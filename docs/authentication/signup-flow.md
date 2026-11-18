# TMA – Signup Flow

## Overview

This diagram illustrates how a new user registers, gets a profile created, verifies their email, and establishes an authenticated session using Supabase Auth and the PKCE-compatible token-hash confirmation flow.

## Flow Diagram

```mermaid
flowchart TD
    A["User opens signup form"] --> B["Enters email and password"]
    B --> C["Submits form"]
    C --> D["Server Action receives FormData"]
    D --> E{"Zod validation passes?"}

    E -- No --> F["Return validation errors"]
    F --> A

    E -- Yes --> G["Supabase Auth signUp()"]
    G --> H["Insert user into auth.users"]
    H --> I["Database trigger executes"]
    I --> J["Create profile in public.profiles"]
    H --> K["Supabase sends confirmation email"]

    K --> L["User clicks confirmation link"]
    L --> M["Supabase redirects to /auth/confirm"]
    M --> N["Confirmation route reads token_hash and type"]
    N --> O["Call verifyOtp()"]
    O --> P{"Verification successful?"}

    P -- No --> Q["Redirect to login with verification error"]
    P -- Yes --> R["Establish authenticated session using cookies"]
    R --> S["Redirect to dashboard"]
```

## Main Components

| Component           | Responsibility                                               |
| ------------------- | ------------------------------------------------------------ |
| AuthForm            | Collects user credentials                                    |
| Server Action       | Handles signup request                                       |
| Zod                 | Validates submitted data                                     |
| Supabase Auth       | Creates authentication user and initiates email verification |
| auth.users          | Stores authentication records                                |
| Database trigger    | Automatically creates profile                                |
| public.profiles     | Stores application profile                                   |
| RLS                 | Controls database access                                     |
| Confirmation email  | Provides the email verification link                         |
| Confirmation route  | Verifies the token hash and establishes the session          |
| Supabase SSR client | Manages authentication cookies on the server                 |

## Important Notes

- A profile is created when the authentication user is inserted into `auth.users`.
- Email verification happens after account creation.
- The database trigger creates the profile independently of email verification.
- The confirmation email contains a token hash (`{{ .TokenHash }}`).
- The confirmation route calls `supabase.auth.verifyOtp()` with the token hash and email type.
- A successful verification establishes an authenticated session through the Supabase server client and cookies.
- The user is redirected to the dashboard after successful verification.
- Protected pages must verify the user's session before granting access.
- RLS policies control what authenticated users can access in the database.

## Current Implementation Status

- [x] Signup form and validation
- [x] Signup Server Action
- [x] Supabase Auth integration
- [x] Profile creation trigger
- [x] Confirmation route implementation
- [ ] Configure custom confirmation email template
- [ ] Test complete email verification flow
- [ ] Build protected dashboard
- [ ] Implement login

**Note:** The token-hash confirmation route is implemented, but the complete flow still needs testing with an email template containing `{{ .TokenHash }}`. The current default Supabase email template may still use the authorization-code flow.
