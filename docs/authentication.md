# Authentication

## 1. Sign Up

```mermaid
flowchart TD
    A([Start]) --> B[Get email and password]
    B --> C[Validate email and password]
    C --> D{Is input valid?}

    D -->|No| E[Show validation error]
    E --> Z([End])

    D -->|Yes| F[Call Supabase signUp]
    F --> G{Signup successful?}

    G -->|No| H[Show signup error]
    H --> Z

    G -->|Yes| I[Database trigger creates user profile]
    I --> J[Supabase establishes authenticated session]
    J --> K[Redirect to dashboard]
    K --> Z
```

Supabase Auth creates a new authentication user. A database trigger automatically creates the corresponding profile in `public.profiles` after the new user is inserted into `auth.users`.

Email confirmation is disabled in the current configuration. Therefore, successful email/password signup establishes an authenticated session, allowing users to access their dashboards immediately without verifying their email addresses.

**Implementation:** [Create Profile Trigger](../supabase/migrations/create_profile_trigger.sql)

## 2. Login

```mermaid
flowchart TD
    A([Start]) --> B[Enter email and password]
    B --> C[Validate form data]
    C --> D{Input valid?}

    D -->|No| E[Return field validation errors]
    E --> Z([End])

    D -->|Yes| F[Call Supabase signInWithPassword]
    F --> G{Authentication successful?}

    G -->|No| H[Return login error]
    H --> Z

    G -->|Yes| I[Validate redirect parameter]
    I --> J{Redirect parameter valid?}
    J -->|Yes| K[Redirect to requested page]
    J -->|No| L[Redirect to dashboard]

    K --> Z
    L --> Z
```

**Implementation:**
- Server action: `features/auth/actions/login.ts`
- Login validation: `features/auth/schemas/login-schema.ts`
- Redirect validation: `features/auth/schemas/redirect-schema.ts`

## 3. Password Recovery OTP Verification

The `/auth/confirm` route verifies the OTP token supplied through a password recovery link.

After successful verification, the user is redirected to `/reset-password`. Invalid parameters or failed verification redirect the user to `/auth/error`.

Email confirmation for new account registration is currently disabled.

```mermaid
flowchart TD
    A([Start]) --> B[User clicks password recovery link]
    B --> C[Supabase redirects to /auth/confirm]
    C --> D[Extract token_hash and type]
    D --> E[Validate parameters]

    E --> F{Parameters valid?}
    F -->|No| G[Redirect to /auth/error]
    F -->|Yes| H[Call Supabase verifyOtp]

    H --> I{Verification successful?}
    I -->|No| J[Map error code]
    J --> G

    I -->|Yes| K[Redirect to /reset-password]

    K --> Z([End])
    G --> Z
```

**Implementation:**
- Route handler: `app/auth/confirm/route.ts`
- Parameter validation: `features/auth/schemas/auth-parameters-schema.ts`
- Error mapping: `features/auth/helpers/get-error-codes.ts`

## 4. Forgot Password

```mermaid
flowchart TD
    A([Start]) --> B[Enter email address]
    B --> C[Validate email]
    C --> D{Input valid?}

    D -->|No| E[Return validation error]
    E --> Z([End])

    D -->|Yes| F[Call Supabase resetPasswordForEmail]
    F --> G{Request successful?}

    G -->|No| H[Return error message]
    H --> Z

    G -->|Yes| I[Show success message]
    I --> J[User receives recovery email]
    J --> K[User clicks recovery link]
    K --> L[Redirect to /auth/confirm]
    L --> M[Verify recovery token]
    M --> N{Verification successful?}

    N -->|No| O[Redirect to auth error]
    N -->|Yes| P[Redirect to /reset-password]

    O --> Z
    P --> Z
```

The `resetPasswordForEmail()` method requests a password recovery email. It does not change the user's password. The password is updated later through the Reset Password flow.

**Implementation:**
- Server action: `features/auth/actions/forgot-password.ts`
- Validation: `features/auth/schemas/forgot-password-schema.ts`
- Confirmation route: `app/auth/confirm/route.ts`

## 5. Google OAuth

```mermaid
flowchart TD
    A([Start]) --> B[User clicks Continue with Google]
    B --> C[Call signInWithGoogle]
    C --> D[Validate next parameter]
    D --> E[Call Supabase signInWithOAuth]
    E --> F{Request successful?}

    F -->|No| G[Redirect to auth error]
    F -->|Yes| H[Redirect user to Google]

    H --> I[User authenticates with Google]
    I --> J[Google redirects to /auth/callback]
    J --> K[Extract authorization code]
    K --> L[Validate authorization code]
    L --> M{Code valid?}

    M -->|No| G
    M -->|Yes| N[Call exchangeCodeForSession]
    N --> O{Exchange successful?}

    O -->|No| G
    O -->|Yes| P[Redirect to validated next route]

    P --> Z([End])
    G --> Z
```

When Google authentication creates a new Supabase user, the database trigger automatically creates the corresponding profile.

**Implementation:**
- Server action: `features/auth/actions/sign-in-with-google.ts`
- Callback route: `app/auth/callback/route.ts`
- Callback validation: `features/auth/schemas/oauth-callback-schema.ts`
- Profile creation: `supabase/migrations/create_profile_trigger.sql`

## 6. Reset Password

```mermaid
flowchart TD
    A([Start]) --> B[Enter new password and confirm password]
    B --> C[Validate form data]
    C --> D{Input valid?}

    D -->|No| E[Return field validation errors]
    E --> Z([End])

    D -->|Yes| F[Call Supabase updateUser]
    F --> G{Password update successful?}

    G -->|No| H[Return update error]
    H --> Z

    G -->|Yes| I[Return success message]
    I --> J([End])
```

Before reaching this flow, the user must successfully verify the recovery token through `/auth/confirm`.

**Implementation:**
- Server action: `features/auth/actions/update-password.ts`
- Validation: `features/auth/schemas/update-password-schema.ts`

## 7. Logout

```mermaid
flowchart TD
    A([Start]) --> B[User initiates logout]
    B --> C[Call Supabase signOut]
    C --> D{Logout successful?}

    D -->|No| E[Handle logout error]
    D -->|Yes| F[Redirect to login]

    E --> G([End])
    F --> G
```

**Implementation:**
- Server action: `features/auth/actions/logout.ts`