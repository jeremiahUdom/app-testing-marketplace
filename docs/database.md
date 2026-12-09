# Database Documentation

## 1. Overview

TMA uses PostgreSQL through Supabase as its relational database.

The database stores user profiles, campaigns, and campaign memberships. It also uses database functions, triggers, and views to support application operations.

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

### 3.1 Profiles

Stores application-specific information about registered users. Each profile corresponds to a user in Supabase Authentication.

| Column | Type | Nullable | Default |
|---|---|---|---|
| id | UUID | No | — |
| display_name | TEXT | Yes | — |
| email | TEXT | No | — |
| avatar_url | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | NOW() |
| updated_at | TIMESTAMPTZ | No | NOW() |

**Constraints:**
- `id` is the primary key.
- `id` references `auth.users(id)`.
- Deleting an authentication user automatically deletes their profile through `ON DELETE CASCADE`.

### 3.2 Campaigns

Stores testing campaigns published by users.

| Column | Type | Nullable | Default |
|---|---|---|---|
| id | UUID | No | gen_random_uuid() |
| owner_id | UUID | No | — |
| app_name | TEXT | No | — |
| app_icon_url | TEXT | Yes | — |
| description | TEXT | No | — |
| instructions | TEXT[] | No | — |
| testing_link | TEXT | No | — |
| contact_email | TEXT | No | — |
| status | campaign_status | No | open |
| created_at | TIMESTAMPTZ | No | NOW() |
| updated_at | TIMESTAMPTZ | No | NOW() |

**Constraints:**
- `id` is the primary key.
- `owner_id` references `profiles(id)`.
- Deleting a profile automatically deletes campaigns owned by that profile.
- `app_name` cannot be empty or contain only whitespace.
- `description` cannot be empty or contain only whitespace.
- `instructions` must contain at least one item, and no item can be an empty string.

### 3.3 Campaign Members

Stores users' participation in campaigns. It connects profiles to campaigns through a many-to-many relationship.

| Column | Type | Nullable | Default |
|---|---|---|---|
| id | UUID | No | gen_random_uuid() |
| campaign_id | UUID | No | — |
| user_id | UUID | No | — |
| joined_at | TIMESTAMPTZ | No | NOW() |
| participation_status | participation_status | No | joined |
| updated_at | TIMESTAMPTZ | No | NOW() |

**Constraints:**
- `id` is the primary key.
- `campaign_id` references `campaigns(id)`.
- `user_id` references `profiles(id)`.
- The combination of `campaign_id` and `user_id` must be unique.
- Deleting a campaign or profile automatically deletes its associated membership records.

## 4. Relationships

- **Profiles and Campaigns:** One-to-many. A profile can own multiple campaigns, while each campaign has one owner.
- **Profiles and Campaign Members:** One-to-many. A profile can have multiple campaign membership records.
- **Campaigns and Campaign Members:** One-to-many. A campaign can have multiple members.

`campaign_members` acts as the junction table connecting profiles and campaigns, implementing a many-to-many participation relationship.

## 5. Enums

### campaign_status

Used by `campaigns.status`.

| Value | Description |
|---|---|
| `open` | Campaign is open for participation. |
| `closed` | Campaign is closed to new participation. |

Default: `open`.

### participation_status

Used by `campaign_members.participation_status`.

| Value | Description |
|---|---|
| `joined` | User has joined the campaign. |
| `completed` | User has completed participation. |
| `left` | User has left the campaign. |

Default: `joined`.

## 6. Database Functions

### Application RPC Functions

| Function | Purpose |
|---|---|
| `join_campaign()` | Allows authenticated users to join or rejoin an open campaign while preventing owners from joining their own campaigns. |
| `get_dashboard_campaigns()` | Retrieves created and joined campaigns for the user's dashboard, including campaign and tester counts. |
| `get_created_campaigns()` | Retrieves campaigns owned by the authenticated user, including tester counts. |
| `get_joined_campaigns()` | Retrieves campaigns the authenticated user has joined and their participation statuses. |
| `get_created_campaign_members()` | Retrieves testers and their email addresses for a campaign owned by the authenticated user. |
| `get_joined_campaign_details()` | Retrieves details of a campaign the authenticated user has joined. |
| `update_campaign_participation()` | Updates the authenticated user's participation status to completed or left. |

### Trigger Functions

| Function | Purpose |
|---|---|
| `handle_new_user()` | Creates a profile when a new Supabase Auth user is registered. |
| `handle_updated_at()` | Automatically updates the `updated_at` timestamp when a record is modified. |

## 7. Triggers and Automation

### Profile Creation

The `on_auth_user_created` trigger executes `handle_new_user()` after a new record is inserted into `auth.users`.

It creates a corresponding record in `public.profiles`, using the authentication user's ID, email, and available metadata.

### Automatic Timestamp Updates

The `handle_updated_at()` function updates the `updated_at` column before a record is updated.

It is attached to all three application tables:

| Table | Trigger |
|---|---|
| profiles | `set_profiles_updated_at` |
| campaigns | `set_campaigns_updated_at` |
| campaign_members | `set_campaign_members_updated_at` |

### Row Level Security (RLS)

Row Level Security is enabled on all three application tables:

- `profiles`
- `campaigns`
- `campaign_members`

RLS controls how users access and modify database records. The policies define which operations each user is permitted to perform.

See [Row Level Security](./rls.md) for the policies and access rules.

## 8. Database Views

The database contains two views used to expose public campaign information to the application.

Both views:
- Return only campaigns with `open` status.
- Use `security_invoker = true`, meaning underlying permissions and RLS policies are evaluated using the querying user's privileges.

### public_campaigns

Exposes basic information about open campaigns.

**Columns:** `id`, `app_name`, `app_icon_url`, `description`, `created_at`.

**Usage:** Used on the campaign browsing page (`/campaigns`) to display the list of available campaigns.

### public_campaign_details

Exposes additional information about open campaigns.

**Columns:** `id`, `app_name`, `app_icon_url`, `description`, `instructions`, `created_at`.

**Usage:** Used on the individual campaign details page (`/campaigns/[id]`) to display campaign information, including testing instructions.

The detailed view includes campaign instructions, while the listing view does not.