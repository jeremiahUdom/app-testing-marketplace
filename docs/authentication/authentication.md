```mermaid
flowchart TD
    A([User selects Login]) --> B[Login form]
    B --> C{Choose authentication method}

    C -->|Email and password| D[Submit credentials]
    D --> E[Validate with loginSchema]
    E --> F{Valid?}
    F -->|No| G[Return field validation errors]
    G --> B
    F -->|Yes| H[Supabase signInWithPassword]
    H --> I{Authentication successful?}
    I -->|No| J[Return invalid credentials error]
    J --> B
    I -->|Yes| K[Validate next with redirectSchema]
    K --> L{Safe redirect?}
    L -->|Yes| M[Redirect to next]
    L -->|No| N[Redirect to dashboard]

    C -->|Continue with Google| O[Submit Google sign-in]
    O --> P[Validate next destination]
    P --> Q[Build OAuth callback URL]
    Q --> R[Supabase signInWithOAuth]
    R --> S{OAuth URL returned?}
    S -->|No| T[Redirect to authentication error]
    S -->|Yes| U[Redirect to Google]

    U --> V[Google authentication]
    V --> W[Return to /auth/callback]
    W --> X[Validate authorization code]
    X --> Y{Valid code?}
    Y -->|No| T
    Y -->|Yes| Z[Exchange code for Supabase session]
    Z --> AA{Session exchange successful?}
    AA -->|No| T
    AA -->|Yes| AB[Validate next destination]
    AB --> AC{Safe redirect?}
    AC -->|Yes| M
    AC -->|No| N

    M --> AD([Authenticated user destination])
    N --> AD
    T --> AE([Authentication error page])
```