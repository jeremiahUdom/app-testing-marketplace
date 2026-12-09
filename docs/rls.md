# Row Level Security (RLS)

## 1. Overview

TMA uses PostgreSQL Row Level Security (RLS) to control which records users can access or modify.

RLS is enabled on all three application tables:
- `profiles`
- `campaigns`
- `campaign_members`

The policies use the authenticated user's ID, obtained through `auth.uid()`, to enforce ownership and access restrictions.

## 2. RLS Policies

### 2.1 Profiles

| Policy | Operation | What it allows | Why we need it |
|---|---|---|---|
| Users can view their own profile | SELECT | Users can view their own profile. | Allows the application to retrieve the signed-in user's profile information. |
| Users can update their own profile | UPDATE | Users can update their own profile, with ownership checked before and after the update. | Prevents users from modifying another user's profile or changing its ownership ID. |

### 2.2 Campaigns

| Policy | Operation | What it allows | Why we need it |
|---|---|---|---|
| Anyone can view open campaigns | SELECT | Anonymous and authenticated users can view open campaigns. | Allows visitors to browse available campaigns without signing in. |
| Authenticated users can create campaigns | INSERT | Authenticated users can create campaigns only when `owner_id` matches their user ID. | Ensures users publish campaigns under their own accounts. |
| Owners can update their campaigns | UPDATE | Users can update campaigns they own. | Prevents users from modifying campaigns belonging to others. |
| Users can view their own campaigns | SELECT | Authenticated users can view campaigns they own. | Allows owners to access their campaigns, including closed campaigns. |

### 2.3 Campaign Members

| Policy | Operation | What it allows | Why we need it |
|---|---|---|---|
| Users can view their own memberships | SELECT | Users can view membership records where `user_id` matches their user ID. | Allows users to retrieve their own campaign participation without exposing other users' memberships. |

## 3. Policy Design Decisions

Some membership operations are handled through database functions rather than direct table policies.

| Operation | Implementation | Reason |
|---|---|---|
| Joining a campaign | `join_campaign()` | Enforces authentication, campaign availability, ownership restrictions and duplicate prevention. |
| Updating participation | `update_campaign_participation()` | Restricts participation changes to the authenticated user's own membership and permitted statuses. |

No direct DELETE policies are currently defined because the application does not provide direct deletion operations for these tables.

Profiles are not publicly accessible because the application does not require public profile browsing.

## 4. RLS Status

The following application tables have RLS enabled:

| Table | RLS Enabled |
|---|---|
| profiles | Yes |
| campaigns | Yes |
| campaign_members | Yes |

## 5. Access Control Summary

| Table | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| profiles | Own profile | — | Own profile | — |
| campaigns | Open campaigns and own campaigns | Own campaigns | Own campaigns | — |
| campaign_members | Own memberships | Handled by database function | Handled by database function | — |

**Note:** Database functions using `SECURITY DEFINER` have separate execution privileges and authorization requirements. These are reviewed as part of the database function security review.