# Server Operations

## 1. Overview

TMA uses Next.js Server Actions and Supabase to handle server-side operations. Zod is used to validate incoming data before processing operations.

When a user initiates an operation, the frontend communicates with a Server Action. The Server Action validates the input where necessary, performs the required checks and interacts with the appropriate Supabase service.

Depending on the operation, this may involve:

- **Zod:** Validating incoming data.
- **Supabase Auth:** Retrieving and verifying the authenticated user.
- **PostgreSQL:** Reading or modifying application data through tables, views and database functions.
- **Supabase Storage:** Uploading, updating or deleting campaign icons.

The server returns the operation's result to the frontend, where the UI responds accordingly.

## 2. Supabase Clients

TMA uses the `@supabase/ssr` package to integrate Supabase with Next.js server-side rendering and cookie-based authentication.

Three Supabase clients are used, each with a different responsibility:

- Browser client
- Server client
- Proxy client

### 2.1 Browser Client

**File:** `lib/supabase/client.ts`

The browser client is created using `createBrowserClient()`.

**Responsibilities:**
- Handles Supabase operations from Client Components.
- Provides access to the user's authentication session in the browser.
- Uses browser cookies for session handling.
- Uses the generated `Database` type for TypeScript type safety.

### 2.2 Server Client

**File:** `lib/supabase/server.ts`

The server client is created using `createServerClient()` and Next.js's `cookies()` API.

**Responsibilities:**
- Handles Supabase operations in Server Components, Server Actions and Route Handlers.
- Reads authentication cookies from the current request.
- Writes updated authentication cookies when the context allows it.
- Provides access to the current user's session during server-side operations.

The client receives the Next.js cookie store through its `getAll()` and `setAll()` methods.

The `setAll()` method uses a `try/catch` because Server Components cannot directly modify cookies. Session refresh is handled by the proxy.

### 2.3 Proxy Client

**File:** `proxy.ts`

The proxy creates a Supabase server client for incoming requests using `createServerClient()`.

**Responsibilities:**
- Reads authentication cookies from incoming requests.
- Calls `supabase.auth.getClaims()` to validate the JWT and retrieve its claims.
- Refreshes authentication sessions when necessary.
- Synchronizes updated cookies between the request and response.
- Checks whether a requested route is public or protected.
- Redirects unauthenticated users to the login page while preserving their intended destination.

The proxy uses `getAll()` to read request cookies and `setAll()` to synchronize refreshed cookies with both the request and response.

### 2.4 Summary

| Client | Main responsibility |
|---|---|
| Browser client | Browser-side Supabase operations and session access. |
| Server client | Server-side Supabase operations and session access. |
| Proxy client | Session refresh and route-level access control. |

All three clients use the project's Supabase URL and publishable key.

**Note:** Proxy route protection does not replace database authorization. RLS policies and database function checks remain responsible for protecting data and operations.

## 3. Major Operations

### 3.1 Creating a Campaign

**Purpose:** Allows an authenticated user to publish a new campaign, optionally including an app icon.

The operation involves three main services:

- **Next.js Server Action:** Handles authentication and input validation using Zod.
- **PostgreSQL:** Stores the campaign information.
- **Supabase Storage:** Stores the campaign icon and provides its public URL.

```mermaid
flowchart TD
    A([Start]) --> B[Initialize Supabase server client]
    B --> C[Get authenticated user]
    C --> D{Authenticated?}

    D -->|No| E[Redirect to login]
    D -->|Yes| F[Validate form data with Zod]

    F --> G{Valid?}
    G -->|No| H[Return validation errors]
    G -->|Yes| I[Insert campaign into PostgreSQL]

    I --> J{Insert successful?}
    J -->|No| K[Return error]
    J -->|Yes| L{Icon provided?}

    L -->|No| M[Return success]
    L -->|Yes| N[Upload icon to Supabase Storage]

    N --> O{Upload successful?}
    O -->|No| P[Return success with warning]
    O -->|Yes| Q[Get public icon URL]

    Q --> R[Update campaign with icon URL]
    R --> S{Update successful?}

    S -->|No| T[Return success with warning]
    S -->|Yes| M

    M --> U([End])
    P --> U
    T --> U
    H --> U
    K --> U
    E --> U
```

**Important:** Campaign creation and icon upload are separate operations. 
If the campaign is created successfully but the icon upload fails, the campaign remains created without an icon.

If the icon uploads successfully but saving its public URL fails, the campaign remains created without an associated icon URL, while the uploaded file remains in Storage.

### 3.2 Joining a Campaign

**Purpose:** Allows an authenticated user to join or rejoin an open campaign.

#### Application Flow

The Server Action validates the campaign ID, checks authentication and calls the PostgreSQL RPC function.

```mermaid
flowchart TD
    A([Start]) --> B[Frontend invokes joinCampaign]
    B --> C[Validate campaign ID]
    C --> D{Valid ID?}

    D -->|No| E[Return validation error]
    D -->|Yes| F[Initialize Supabase server client]

    F --> G[Get authenticated user]
    G --> H{Authenticated?}

    H -->|No| I[Redirect to login]
    H -->|Yes| J[Call join_campaign RPC]

    J --> K{RPC successful?}
    K -->|No| L[Return error]
    K -->|Yes| M{RPC returned false?}

    M -->|Yes| N[Return existing membership message]
    M -->|No| O[Return successful join message]

    E --> P([End])
    I --> P
    L --> P
    N --> P
    O --> P
```

#### Database Function: `join_campaign()`

The RPC function handles the actual membership operation in PostgreSQL.

```mermaid
flowchart TD
    A([Start]) --> B[Receive campaign ID]
    B --> C[Check authenticated user]
    C --> D{Authenticated?}

    D -->|No| E[Reject operation]
    D -->|Yes| F[Find campaign and check status]

    F --> G{Campaign exists and is open?}
    G -->|No| H[Reject operation]
    G -->|Yes| I{Is user the campaign owner?}

    I -->|Yes| J[Reject operation]
    I -->|No| K[Check existing membership]

    K --> L{Membership exists?}
    L -->|No| M[Insert new membership]
    L -->|Yes| N{Previous status is left?}

    N -->|No| O[Return false]
    N -->|Yes| P[Update status to joined]

    M --> Q[Return true]
    P --> Q
    Q --> R([End])
    O --> R
    E --> R
    H --> R
    J --> R
```

**Database Operation:** Calls `join_campaign(p_campaign_id)`.

**Membership Rules:**
- Only authenticated users can join.
- Campaign owners cannot join their own campaigns.
- Only open campaigns can be joined.
- Existing active or completed memberships are not duplicated or reset.
- Users who previously left can rejoin.

**Result:**
- `true`: A new membership was created or a previous membership was reactivated.
- `false`: The user already has a membership that cannot be reactivated.
- RPC error: The action returns an error message.

### 3.3 Updating Campaign Status

**Purpose:** Allows a campaign owner to change a campaign's status between `open` and `closed`.

#### Application Flow

The Server Action validates the campaign ID and requested status before updating the campaign in PostgreSQL.

```mermaid
flowchart TD
    A([Start]) --> B[Frontend invokes updateCampaignStatus]
    B --> C[Validate campaign ID and status]
    C --> D{Valid input?}

    D -->|No| E[Return validation error]
    D -->|Yes| F[Initialize Supabase server client]

    F --> G[Update campaign status in PostgreSQL]
    G --> H{Update successful?}

    H -->|No| I[Return error]
    H -->|Yes| J[Return success and updated status]

    E --> K([End])
    I --> K
    J --> K
```

#### Database Authorization

The operation uses a direct `UPDATE` query on the `campaigns` table rather than an RPC function.

The `campaigns` UPDATE RLS policy ensures that only the campaign owner can update their campaign.

The Server Action does not perform a separate ownership check. Authorization is enforced by the campaigns UPDATE RLS policy.

```mermaid
flowchart TD
    A([Update request]) --> B[PostgreSQL checks UPDATE RLS policy]
    B --> C{auth.uid equals owner_id?}

    C -->|No| D[Reject update]
    C -->|Yes| E[Apply campaign status update]

    E --> F[Return updated campaign]
    D --> G([End])
    F --> G
```

**Database Operation:** Updates `campaigns.status` for the specified campaign.

**Allowed Statuses:** `open`, `closed`.

**Authorization:** Enforced by the campaigns UPDATE RLS policy, which restricts updates to campaign owners.

**Result:** Returns a success message and the updated status, or an error message if the update fails.

### 3.4 Updating Participation Status

**Purpose:** Allows a tester to mark their participation as completed or leave a campaign.

#### Application Flow

The Server Action validates the campaign ID and requested status using Zod before calling the database function.

```mermaid
flowchart TD
    A([Start]) --> B[Frontend invokes updateCampaignParticipation]
    B --> C[Validate campaign ID and status with Zod]
    C --> D{Valid input?}

    D -->|No| E[Return validation error]
    D -->|Yes| F[Initialize Supabase server client]

    F --> G[Call update_campaign_participation RPC]
    G --> H{RPC successful?}

    H -->|No| I[Return error]
    H -->|Yes| J{Requested status?}

    J -->|completed| K[Return completion message]
    J -->|left| L[Return leave confirmation]

    E --> M([End])
    I --> M
    K --> M
    L --> M
```

#### Database Function: `update_campaign_participation()`

The RPC handles the actual membership update in PostgreSQL.

```mermaid
flowchart TD
    A([Start]) --> B[Receive campaign ID and requested status]
    B --> C[Check authenticated user]
    C --> D{Authenticated?}

    D -->|No| E[Reject operation]
    D -->|Yes| F{Status is completed or left?}

    F -->|No| G[Reject operation]
    F -->|Yes| H[Find user's active campaign membership]

    H --> I{Joined membership exists?}
    I -->|No| J[Reject operation]
    I -->|Yes| K[Update participation status]

    K --> L[Return successful result]

    E --> M([End])
    G --> M
    J --> M
    L --> M
```

**Database Operation:** Calls `update_campaign_participation(p_campaign_id, p_status)`.

**Allowed Statuses:** `completed`, `left`.

**Authorization:** 
The database function checks the authenticated user and their campaign membership before applying the update.

The Server Action delegates authentication and membership authorization to the database function. The function verifies the authenticated user and their membership before updating the participation status.

**Result:** Returns a success message based on the requested status, or an error if the RPC fails.

## 4. Error Handling

TMA handles errors at different stages of server-side operations to prevent invalid requests from being processed and to provide meaningful feedback to users.

### 4.1 Validation Errors

Zod validates incoming data before database or storage operations are performed.

If validation fails, the Server Action returns a validation error without continuing.

### 4.2 Authentication and Authorization Errors

Authentication checks ensure that users are signed in before performing operations that require an authenticated session.

Authorization checks determine whether users have permission to perform specific operations.

TMA enforces authorization through:
- Row Level Security (RLS) policies.
- Explicit authentication and ownership checks inside database functions.

Unauthenticated users may be redirected to the login page, while unauthorized database operations are rejected.

### 4.3 Database Errors

When a Supabase database operation or RPC returns an error, the Server Action handles the failure and returns an appropriate error message to the frontend.

### 4.4 Storage Errors

Campaign creation and icon upload are separate operations.

If campaign creation succeeds but icon upload fails, the campaign remains created without an icon.

If the icon uploads successfully but saving its public URL to the campaign record fails, the campaign remains created without an associated icon URL, while the uploaded file remains in Storage.

In both cases, the action returns a successful campaign creation result with a warning.