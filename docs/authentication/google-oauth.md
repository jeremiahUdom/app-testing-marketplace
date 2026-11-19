# Google sign-in and account creation

`components/ui/GoogleSignupButton.tsx` renders the Google button used by
`features/auth/components/auth-form.tsx` on both `/signup` and `/login`.

There is one Google flow. The app asks Supabase to start Google OAuth.
Supabase and Google determine whether the person signs in to an existing user
or receives a new account under the project's provider settings.

1. The user selects **Continue with Google**.
2. The button calls `features/auth/actions/sign-in-with-google.ts`.
3. That action creates the server client from `lib/supabase/server.ts` and
   calls `supabase.auth.signInWithOAuth({ provider: "google" })`.
4. It passes `${NEXT_PUBLIC_BASE_URL}/auth/callback` as the return URL.
5. Supabase returns an authorization URL. Next.js redirects the browser and
   the user completes Google sign-in or consent.
6. Supabase returns the browser to `app/auth/callback/route.ts` with `code`.
7. The route calls `exchangeCodeForSession(code)`. On success the server client
   writes the Supabase session cookies and redirects to `/dashboard`.

```mermaid
flowchart TD
    A[Continue with Google] --> B[sign-in-with-google.ts]
    B --> C[Supabase signInWithOAuth]
    C --> D{Authorization URL returned?}
    D -->|No| E["/auth/error oauth_failed"]
    D -->|Yes| F[Google sign-in or consent]
    F --> G["/auth/callback with code"]
    G --> H{Code present?}
    H -->|No| E
    H -->|Yes| I[Supabase exchangeCodeForSession]
    I --> J{Exchange succeeds?}
    J -->|No| E
    J -->|Yes| K[Set session cookies]
    K --> L["/dashboard"]
```

`app/auth/callback/route.ts` treats a missing code and a failed exchange in the
same way: it redirects to `/auth/error?code=oauth_failed`. The fixed message is
in `features/auth/constants/error-content.ts`.

The callback does not read OAuth `error` or `error_code` query values. A
cancelled flow that returns without `code` therefore uses the same generic error
page.

The repository does not contain the Supabase Google-provider setup or the live
redirect allow-list. The complete hosted Google flow cannot be confirmed from
source alone. See [Known Issues and Limitations](./README.md#known-issues-and-limitations).
