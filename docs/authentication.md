# Authentication

TMA uses **Supabase Auth** for user authentication, with the following providers:

- **Email (Password)**
- **Google (OAuth)**

## User Profiles

Supabase Auth manages user accounts, while the `public.profiles` table stores the profile information used by the application.

Each profile is linked to its corresponding Supabase Auth user through the same UUID (`auth.users.id` and `profiles.id`).

Profiles are created automatically through a custom PostgreSQL trigger. When a new user is inserted into `auth.users`, the `on_auth_user_created` trigger executes `handle_new_user()`, a custom PostgreSQL trigger function that creates the corresponding record in `public.profiles`.

This applies to both email/password and Google signups. The application does not need a separate profile-creation operation.

## Email Confirmation

Email confirmation is disabled for the MVP. Users can access their accounts immediately after signing up with email and password, without verifying their email address.