# Authentication

## 1. Overview

TMA uses **Supabase Auth** to manage user authentication and **Next.js Server Actions** to handle authentication-related operations.

The authentication system is responsible for:

- Creating user accounts.
- Verifying email addresses.
- Signing users in.
- Maintaining authenticated sessions.
- Protecting dashboard routes.
- Signing users out.
- Recovering forgotten passwords.

Supabase handles credential verification, account management, and session management. Next.js provides the application interface, Server Actions, route protection, and server-side integration.

## 2. Authentication Architecture

### 2.1 Architecture Overview

The authentication system consists of five main parts:

**1. Authentication UI**

The client-facing interface where users interact with authentication features.

Examples:
- Login form.
- Signup form.
- Password recovery form.
- Password reset form.

The shared `AuthForm` component handles both login and signup interfaces.

**2. Server Actions**

Server Actions handle form submissions and authentication operations on the server.

They are responsible for:
- Receiving form data.
- Validating inputs with Zod.
- Communicating with Supabase Auth.
- Returning errors and feedback.
- Redirecting users when necessary.

**3. Supabase Auth**

Supabase Auth is responsible for:
- Account creation.
- Credential verification.
- Email verification.
- Session creation and termination.
- Password recovery.

**4. Supabase SSR Client**

The application uses `@supabase/ssr` to integrate Supabase authentication with Next.js.

It provides server-side access to the authenticated user's session through cookies.

The server client is implemented in:

`src/lib/supabase/server.ts`

**5. Proxy and Route Protection**

The root `proxy.ts` invokes the session-update utility in:

`src/lib/supabase/proxy.ts`

The proxy:
- Refreshes authentication sessions when necessary.
- Updates authentication cookies.
- Checks whether the user is authenticated when accessing protected dashboard routes.
- Redirects unauthenticated users to `/login`.

The dashboard layout also checks authentication server-side using `supabase.auth.getUser()`.

### 2.2 Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[Authentication UI]

    B --> C[Next.js Server Actions]
    C --> D[Zod Validation]
    D --> E[Supabase Auth]

    E --> F[Authentication Result]
    F --> G[Session Cookies]

    G --> H[Supabase SSR Client]
    H --> I[Next.js Proxy]

    I --> J{Authenticated?}
    J -->|Yes| K[Protected Dashboard]
    J -->|No| L[Redirect to Login]

    K --> M[Dashboard Layout]
    M --> N[Supabase Database]
```

### 2.3 Project Structure

```text
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   │
│   ├── auth/
│   │   └── confirm/
│   │       └── route.ts
│   │
│   └── dashboard/
│       └── layout.tsx
│
├── features/
│   └── auth/
│       ├── actions/
│       │   ├── login.ts
│       │   ├── logout.ts
│       │   └── signup.ts
│       │
│       ├── schemas/
│       │   ├── login.ts
│       │   └── signup.ts
│       │
│       └── components/
│           ├── auth-form.tsx
│           ├── password-field.tsx
│           └── email-confirmation-message.tsx
│
├── lib/
│   └── supabase/
│       ├── server.ts
│       └── proxy.ts
│
└── proxy.ts
```

**Separation of responsibilities:**

- `app/`: Defines routes and pages.
- `features/auth/actions/`: Contains authentication operations.
- `features/auth/schemas/`: Contains input validation schemas.
- `features/auth/components/`: Contains reusable authentication UI.
- `lib/supabase/`: Contains Supabase integration utilities.
- Root `proxy.ts`: Connects Next.js requests to the session-update utility.

---

## 3. Authentication Features

### 3.1 User Registration

Registration allows new users to create an account using their email address and password.

**Implementation components:**
- `signupSchema`
- `signup` Server Action
- `AuthForm`
- Supabase `signUp()`

The signup schema validates the email and password before the request reaches Supabase.

Password requirements:
- At least 8 characters.
- One lowercase letter.
- One uppercase letter.
- One digit.
- One special character.

After successful account creation, the user receives an email confirmation prompt.

**Registration flow:**

```mermaid
flowchart TD
    A[User visits Signup page] --> B[Enter email and password]
    B --> C[Submit form]
    C --> D[Signup Server Action]
    D --> E[Validate with Zod]

    E --> F{Input valid?}
    F -->|No| G[Return validation errors]
    G --> H[Display field errors]
    H --> B

    F -->|Yes| I[Supabase signUp]
    I --> J{Account creation successful?}

    J -->|No| K[Return signup error]
    K --> L[Display error message]

    J -->|Yes| M[Supabase sends confirmation email]
    M --> N[Display Check your email message]
```

### 3.2 Email Verification

Email verification confirms that a newly registered user has access to the email address used during registration.

The confirmation callback is implemented at:

`src/app/auth/confirm/route.ts`

The intended flow uses Supabase's token-hash verification approach.

The callback:
1. Receives the verification parameters.
2. Extracts `token_hash` and `type`.
3. Calls Supabase `verifyOtp()`.
4. Establishes the authenticated session on successful verification.
5. Redirects the user to the dashboard.
6. Redirects to an error page when verification fails.

**Email verification flow:**

```mermaid
flowchart TD
    A[User receives confirmation email] --> B[Clicks confirmation link]
    B --> C[ /auth/confirm callback ]
    C --> D[Extract token_hash and type]
    D --> E[Supabase verifyOtp]
    E --> F{Verification successful?}

    F -->|Yes| G[Establish authenticated session]
    G --> H[Update session cookies]
    H --> I[Redirect to Dashboard]

    F -->|No| J[Redirect to verification error]
```

**Configuration note:** The callback expects the token-hash format. The corresponding custom Supabase email template using `{{ .TokenHash }}` still needs to be configured before this exact flow can be fully tested.

### 3.3 User Login

Login allows existing users to access their accounts.

**Implementation components:**
- `loginSchema`
- `login` Server Action
- `AuthForm`
- Supabase `signInWithPassword()`

The login schema validates the email and ensures a password has been provided.

Supabase verifies the credentials and establishes an authenticated session.

On successful authentication, the user is redirected to `/dashboard`.

**Login flow:**

```mermaid
flowchart TD
    A[User visits Login page] --> B[Enter email and password]
    B --> C[Submit form]
    C --> D[Login Server Action]
    D --> E[Validate with Zod]

    E --> F{Input valid?}
    F -->|No| G[Return validation errors]
    G --> H[Display field errors]
    H --> B

    F -->|Yes| I[Supabase signInWithPassword]
    I --> J{Authentication successful?}

    J -->|No| K[Return authentication error]
    K --> L[Display error message]
    L --> B

    J -->|Yes| M[Establish authenticated session]
    M --> N[Redirect to Dashboard]
```

### 3.4 Session Management

Supabase manages authentication sessions, while the application uses cookies to make those sessions available across Next.js requests.

The Supabase SSR client handles cookie access and updates.

The session-update utility:
- Reads existing authentication cookies.
- Refreshes sessions when necessary.
- Writes updated cookies to the request and response.

The root proxy invokes this utility for matching requests.

The dashboard layout independently verifies the current user with `supabase.auth.getUser()` before rendering protected content.

**Session management flow:**

```mermaid
flowchart TD
    A[Incoming Request] --> B[Root Proxy]
    B --> C[Update Session Utility]
    C --> D[Supabase SSR Client]
    D --> E[Read Authentication Cookies]
    E --> F[Refresh Session if Needed]
    F --> G[Update Request and Response Cookies]
    G --> H{Protected Dashboard Route?}

    H -->|No| I[Continue Request]
    H -->|Yes| J[Check Authenticated User]

    J --> K{User Exists?}
    K -->|Yes| L[Allow Dashboard Access]
    K -->|No| M[Redirect to Login]
```

### 3.5 Route Protection

The dashboard is intended for authenticated users only.

Two checks are used:

**Proxy-level protection**

The root proxy protects requests beginning with `/dashboard`. Unauthenticated users are redirected to `/login`.

**Dashboard layout protection**

The dashboard layout calls `supabase.auth.getUser()` and redirects unauthenticated users to `/login`.

The second check provides an additional server-side authorization check before protected dashboard content is rendered.

**Route protection flow:**

```mermaid
flowchart TD
    A[User requests /dashboard] --> B[Proxy checks session]
    B --> C{Authenticated?}

    C -->|No| D[Redirect to /login]
    C -->|Yes| E[Dashboard Layout]

    E --> F[Supabase getUser]
    F --> G{User exists?}

    G -->|No| D
    G -->|Yes| H[Render Dashboard]
```

### 3.6 User Logout

Logout terminates the authenticated session.

**Implementation components:**
- `logout` Server Action.
- Supabase `signOut()`.
- Logout form in `AppSidebar`.

The logout action:
1. Retrieves the current cookies.
2. Creates the Supabase server client.
3. Calls `supabase.auth.signOut()`.
4. Redirects the user to `/login`.

The logout action is connected to the profile dropdown in the dashboard sidebar.

**Logout flow:**

```mermaid
flowchart TD
    A[Authenticated User] --> B[Dashboard]
    B --> C[Open Profile Dropdown]
    C --> D[Click Logout]
    D --> E[Logout Server Action]
    E --> F[Supabase signOut]
    F --> G[Clear Authentication Session]
    G --> H[Redirect to Login]
```

---

## 4. Shared Authentication UI

Login and signup share a single `AuthForm` component.

The component receives a `mode` prop:

- `login`
- `signup`

It selects the appropriate content, Server Action, validation state, and loading state based on the selected mode.

Both `useActionState` hooks are called unconditionally to comply with React's Rules of Hooks.

The component also reuses:
- `PasswordField`
- `GoogleSignupButton`
- `EmailConfirmationMessage`

**Shared UI flow:**

```mermaid
flowchart TD
    A[AuthForm] --> B{Authentication Mode}

    B -->|Login| C[Login Action]
    B -->|Signup| D[Signup Action]

    C --> E[Login Schema]
    D --> F[Signup Schema]

    E --> G[Supabase Auth]
    F --> G

    G --> H[Return Action State]
    H --> I[Display Feedback]
```

---

## 5. Security Considerations

- Supabase publishable keys are used for client/server authentication integration; secret and service-role keys must never be exposed to the browser.
- Authentication operations are performed through server-side actions where appropriate.
- Zod validates user inputs before authentication requests.
- Authentication cookies are managed through `@supabase/ssr`.
- Protected dashboard routes are checked on the server.
- `getUser()` is used for server-side user verification rather than relying solely on client-provided session data.
- Database access must be protected independently through Row Level Security (RLS). Authentication alone does not authorize access to every database record.

---

## 6. Current Implementation Status

| Feature | Status |
|---|---|
| Signup schema | Implemented |
| Signup Server Action | Implemented |
| Login schema | Implemented |
| Login Server Action | Implemented |
| Shared AuthForm | Implemented |
| Password visibility toggle | Implemented |
| Email confirmation UI | Implemented |
| Email verification callback | Implemented; template configuration pending |
| Supabase SSR client | Implemented |
| Session refresh proxy | Implemented |
| Dashboard route protection | Implemented |
| Logout Server Action | Implemented |
| Sidebar logout integration | Implemented |
| Password recovery | Not implemented |
| Password reset | Not implemented |

## 7. Next Steps

The next authentication features to implement are:

1. Forgot password: allow users to request a password-reset email.
2. Password reset: allow users to set a new password through the recovery link.
3. Complete and test the email verification configuration.

The authentication system will then cover the essential email-and-password account lifecycle.