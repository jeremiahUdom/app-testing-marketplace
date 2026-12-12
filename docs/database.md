# Database Documentation

## 1. Overview

TMA uses PostgreSQL through Supabase to store user profiles, campaigns, and campaign memberships.

The database also contains custom functions, triggers, views, and Row Level Security policies that support the application's operations and access rules.

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    PROFILES ||--o{ CAMPAIGNS : owns
    PROFILES ||--o{ CAMPAIGN_MEMBERS : joins
    CAMPAIGNS ||--o{ CAMPAIGN_MEMBERS : has

    PROFILES {
        uuid id PK
        text display_name
        text email
        text avatar_url
        timestamptz created_at
        timestamptz updated_at
    }

    CAMPAIGNS {
        uuid id PK
        uuid owner_id FK
        text app_name
        text app_icon_url
        text description
        text[] instructions
        text testing_link
        text contact_email
        campaign_status status
        timestamptz created_at
        timestamptz updated_at
    }

    CAMPAIGN_MEMBERS {
        uuid id PK
        uuid campaign_id FK
        uuid user_id FK
        timestamptz joined_at
        participation_status participation_status
        timestamptz updated_at
    }
```

## 3. Tables

### profiles

Stores the profile information associated with each authenticated user.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key referencing `auth.users.id` |
| display_name | TEXT | User's display name |
| email | TEXT | User's email address |
| avatar_url | TEXT | Profile image URL |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last update timestamp |

The profile ID uses the same UUID as the corresponding Supabase Auth user. Deleting an Auth user also deletes their profile.

### campaigns

Stores campaigns created by users.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| owner_id | UUID | References `profiles.id` |
| app_name | TEXT | Application name |
| app_icon_url | TEXT | Application icon URL |
| description | TEXT | Campaign description |
| instructions | TEXT[] | Testing instructions |
| testing_link | TEXT | Link to the application |
| contact_email | TEXT | Campaign contact email |
| status | campaign_status | Campaign status |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last update timestamp |

Constraints:
- Campaign names and descriptions cannot be blank.
- Instructions must contain at least one non-empty item.
- Deleting a profile deletes campaigns owned by that profile.

### campaign_members

Records users participating in campaigns.

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| campaign_id | UUID | References `campaigns.id` |
| user_id | UUID | References `profiles.id` |
| joined_at | TIMESTAMPTZ | Membership creation timestamp |
| participation_status | participation_status | Current participation status |
| updated_at | TIMESTAMPTZ | Last update timestamp |

A unique constraint on `(campaign_id, user_id)` ensures that a user has only one membership record per campaign.

Deleting a campaign or profile also deletes the associated membership records.

## 4. Enums

### campaign_status

- `open`
- `closed`

### participation_status

- `joined`
- `completed`
- `left`

## 5. Database Functions

TMA uses PostgreSQL functions for operations that require database-side logic or controlled access to related records.

### Campaign operations

| Function | Purpose |
|---|---|
| `join_campaign(p_campaign_id)` | Joins an open campaign or reactivates a previously left membership. Prevents owners from joining their own campaigns. |
| `update_campaign_participation(p_campaign_id, p_status)` | Allows a member to change their participation from `joined` to `completed` or `left`. |
| `get_created_campaigns()` | Retrieves campaigns owned by the current user, including the number of currently joined testers. |
| `get_joined_campaigns()` | Retrieves campaigns associated with the current user's membership records. |
| `get_dashboard_campaigns()` | Retrieves the user's created and joined campaigns, including campaign counts and tester counts. |
| `get_created_campaign_members(p_campaign_id)` | Retrieves tester information, including email addresses, for a campaign owned by the current user. |
| `get_joined_campaign_details(p_campaign_id)` | Retrieves campaign details for a user with a membership record. |

Additional behaviour:

- `join_campaign` allows rejoining only when the existing membership status is `left`. Existing `joined` or `completed` memberships are not reactivated.
- `update_campaign_participation` only updates memberships currently marked `joined`.
- Dashboard campaign lists are limited to the five most recent campaigns in each category. The total counts are calculated separately.
- Tester counts include only memberships with the `joined` status.
- Membership retrieval functions can also return records marked `completed` or `left`.

### Trigger functions

| Function | Purpose |
|---|---|
| `handle_new_user()` | Creates a profile when a new Supabase Auth user is inserted. |
| `handle_updated_at()` | Updates the `updated_at` timestamp whenever a record is modified. |
| `rls_auto_enable()` | Automatically enables RLS on newly created tables in the `public` schema. |

## 6. Triggers and Automation

### Profile creation

The `on_auth_user_created` trigger runs after a new record is inserted into `auth.users`.

It executes `handle_new_user()`, which creates the corresponding profile using the Auth user's UUID, email, and available metadata.

This applies to both email/password and Google signups.

### Updated timestamps

The following triggers execute `handle_updated_at()` before updates:

- `set_profiles_updated_at`
- `set_campaigns_updated_at`
- `set_campaign_members_updated_at`

### Automatic RLS enablement

TMA has a custom event trigger named `ensure_rls`, which executes `rls_auto_enable()` after relevant DDL commands.

When a new table is created in the `public` schema, the function automatically enables RLS on that table. Policies must still be defined separately.

## 7. Row Level Security

RLS is enabled on `profiles`, `campaigns`, and `campaign_members`.

The policies define the following access rules.

### profiles

- Users can read their own profile.
- Users can update their own profile.
- There are no direct public read, insert, or delete policies.

### campaigns

- Anyone, including unauthenticated visitors, can read open campaigns.
- Authenticated owners can read their own campaigns, including closed campaigns.
- Authenticated users can create campaigns only when `owner_id` matches their authenticated user ID.
- Only campaign owners can update their campaigns.
- There is no direct delete policy.

### campaign_members

- Users can read their own membership records.
- Direct inserts, updates, and deletes are not permitted through table policies.
- Membership changes are handled through the database functions `join_campaign` and `update_campaign_participation`.

## 8. Database Views

TMA uses two public views to expose campaign information without exposing the full campaigns table.

Both views:
- Return only campaigns with `status = 'open'`.
- Use `security_invoker=true`.
- Exclude sensitive campaign fields such as `owner_id`, `testing_link`, and `contact_email`.

### public_campaigns

Exposes:

- `id`
- `app_name`
- `app_icon_url`
- `description`
- `created_at`

Used to retrieve campaign information for the public campaign listing.

### public_campaign_details

Exposes the same fields as `public_campaigns`, with the addition of:

- `instructions`

Used to retrieve the public details of an open campaign.

## 9. Supabase Storage

TMA uses Supabase Storage to store campaign application icons.

### campaign-icons bucket

| Setting | Value |
|---|---|
| Bucket name | `campaign-icons` |
| Public | Yes |
| Maximum file size | 2 MB |
| Allowed formats | PNG, JPEG, WebP |

### File organisation

Campaign icons are stored using the campaign ID:

```text
campaign-icons/{campaign.id}/icon.png
```

### Access rules

- Campaign icons can be retrieved publicly through their object URLs.
- Uploading, updating, and deleting campaign icons are restricted to the campaign owner.
- Storage policies control write access independently of public image retrieval.