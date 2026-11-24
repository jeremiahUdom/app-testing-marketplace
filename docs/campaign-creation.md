# Campaign Creation Flow

## 1. Overview

The active campaign-creation route is [`app/campaigns/create/page.tsx`](../app/campaigns/create/page.tsx). It uses React Hook Form and the shared Zod schema in [`features/campaigns/schema/campaign-schema.ts`](../features/campaigns/schema/campaign-schema.ts), then invokes the Supabase Server Action in [`features/campaigns/actions/create-campaign.ts`](../features/campaigns/actions/create-campaign.ts).

> The repository also contains an older Prisma/NextAuth/UploadThing implementation (`features/campaigns/components/form.tsx` and `features/campaigns/actions/createCampaign.ts`). It is **not imported by the active route** and is not described as the active flow below.

## 2. Architecture

```mermaid
flowchart LR
    U[User] --> F[Campaign creation form<br/>app/campaigns/create/page.tsx]
    F --> RHF[React Hook Form<br/>useForm + useWatch]
    RHF <--> Z[Zod schema<br/>createCampaignSchema]
    RHF -->|valid values + FormData| SA[Server Action<br/>createCampaign]
    SA --> SSR[@supabase/ssr<br/>cookie-backed server client]
    SSR --> AUTH[Supabase Auth<br/>getUser]
    SSR --> DB[Supabase Postgres<br/>campaigns]
    SSR --> ST[Supabase Storage<br/>campaign-icons]
    DB -->|generated id| SA
    SA -->|result / warning / error| F
    F -->|success| R[Router<br/>/dashboard/campaigns/created/:id]
```

| Boundary | Actual responsibility |
| --- | --- |
| Browser | Holds form state, renders validation feedback, builds `FormData`, previews an optional `File`, and redirects on success. |
| Server Action | Re-authenticates, re-validates, inserts the campaign, optionally uploads an icon, and returns a compact result. |
| Supabase | Provides session identity, enforces table/Storage policies, generates the campaign UUID, persists row data, and stores the optional icon. |

## 3. Campaign Creation Flow

```mermaid
sequenceDiagram
    actor User
    participant Page as CreateCampaignPage
    participant RHF as React Hook Form + Zod resolver
    participant Action as createCampaign Server Action
    participant Auth as Supabase Auth
    participant DB as Postgres campaigns
    participant Storage as Storage campaign-icons

    User->>Page: Open /campaigns/create
    Page->>RHF: useForm(defaultValues, zodResolver(schema))
    User->>Page: Enter values / select optional icon
    Page->>RHF: register inputs; setValue(appIcon, File)
    User->>Page: Submit
    Page->>RHF: handleSubmit(handleSubmit)
    RHF->>RHF: Client schema validation
    alt Client validation fails
        RHF-->>Page: formState.errors
        Page-->>User: FieldError messages; no server call
    else Client validation succeeds
        Page->>Page: Build FormData; repeat instructions key
        Page->>Action: createCampaign(FormData)
        Action->>Auth: getUser()
        alt No authenticated user
            Auth-->>Action: error / no user
            Action-->>Page: success: false
            Page-->>User: Error feedback
        else Authenticated user
            Action->>Action: safeParse(FormData) with same schema
            alt Server validation fails
                Action-->>Page: generic error + Zod error tree
                Page-->>User: Generic error feedback
            else Valid data
                Action->>DB: INSERT campaign, owner_id = user.id
                DB-->>Action: campaign.id via select('id').single()
                opt appIcon supplied
                    Action->>Storage: upload <campaign-id>/icon.png
                    Storage-->>Action: upload result
                    Action->>Storage: getPublicUrl(path)
                    Action->>DB: UPDATE app_icon_url WHERE id = campaign.id
                end
                Action-->>Page: success + campaignId + optional warning
                Page->>Page: Set success/warning feedback
                Page->>Page: router.push(created/:campaignId)
            end
        end
    end
```

### Form state at initialization

`defaultValues` creates the six schema fields: `appName: ""`, `appIcon: null`, `description: ""`, `instructions: [""]`, `testingLink: ""`, and `contactEmail: ""`. The single empty instruction guarantees one input row; the remove control is disabled/guarded when it is the only row.

## 4. Validation

```mermaid
flowchart TD
    A[Submit form] --> B[zodResolver(createCampaignSchema)]
    B -->|Invalid| C[RHF formState.errors]
    C --> D[FieldError next to field]
    D --> E[Do not call Server Action]
    B -->|Valid| F[Build FormData]
    F --> G[createCampaign]
    G --> H[createCampaignSchema.safeParse]
    H -->|Invalid| I[Return generic failure + Zod error tree]
    I --> J[Page shows generic error feedback]
    H -->|Valid| K[Authenticate and persist campaign]
```

| Field | Implemented schema rule | UI detail |
| --- | --- | --- |
| `appName` | Trimmed string, minimum 1 character | Required text input. |
| `appIcon` | `null` or `File`; max 2 MiB; PNG, JPEG, or WebP MIME type | Optional. `accept="image/*"` is UI filtering only; Zod performs the real checks. |
| `description` | Trimmed, non-empty, maximum 500 characters | Required textarea; UI also sets `maxLength={500}` and shows a count. |
| `instructions` | Array minimum 1; every trimmed item must be non-empty | Dynamic list; at least one row remains. |
| `testingLink` | Non-empty valid URL with `https:` protocol | Required URL input. |
| `contactEmail` | Trimmed, non-empty valid email | Required email input. |

**Why validate twice?** The resolver gives immediate browser feedback. `safeParse` in the Server Action protects the write path because browser validation and `FormData` can be bypassed or altered.

## 5. Database and Storage

```mermaid
flowchart LR
    V[Validated campaign data] --> I[INSERT public.campaigns<br/>app_icon_url = null]
    I --> ID[select('id').single()<br/>database UUID]
    ID --> O{Icon File?}
    O -->|No| DONE[Return campaignId]
    O -->|Yes| UP[Upload to campaign-icons<br/>&lt;campaign-id&gt;/icon.png]
    UP -->|Success| URL[getPublicUrl(path)]
    URL --> SAVE[UPDATE campaigns<br/>app_icon_url]
    SAVE --> DONE
    UP -->|Failure| WARN1[Return success + upload warning]
    SAVE -->|Failure| WARN2[Return success + URL-save warning]
```

### Campaign row

`supabase/migrations/008_create_campaigns_table.sql` defines a UUID `id` (default `gen_random_uuid()`), required `owner_id`, `app_name`, `description`, `instructions`, `testing_link`, `contact_email`, a constrained `status` (`open`/`closed`), and timestamps. `instructions` is a non-empty `text[]` with no exact empty string. Migration `012_drop_not_null_from_app_icon_url_in_campaigns_table.sql` allows the initial `null` icon URL required by the optional icon path.

### Insert and ID retrieval

`createCampaign` inserts `owner_id: user.id` along with validated values, then calls `.select("id").single()`. The returned UUID is the only ID used for the subsequent Storage path and `app_icon_url` update.

### Optional icon

The browser stores the selected **`File`** in RHF; its object URL is preview-only and is revoked after replacement, removal, and component cleanup. The action uploads the actual file with its `File.type`, `upsert: false`, to `campaign-icons/<campaign-id>/icon.png`, obtains a public URL, and writes it back to the campaign row.

## 6. Security

```mermaid
flowchart TB
    B[Browser request] --> P[Next proxy<br/>refreshes session; redirects unauthenticated protected routes]
    P --> SA[Server Action]
    SA --> AU[Supabase Auth getUser]
    AU -->|user.id| INS[INSERT campaigns<br/>owner_id = user.id]
    INS --> RLSI[RLS INSERT check<br/>auth.uid() = owner_id]
    RLSI --> CID[Campaign UUID]
    CID --> OBJ[Storage object<br/>&lt;campaign-id&gt;/icon.png]
    OBJ --> RLSS[RLS Storage INSERT check]
    RLSS --> CHECK[Bucket = campaign-icons<br/>folder campaign exists<br/>campaign owner = auth.uid()]
    CID --> UPD[UPDATE app_icon_url]
    UPD --> RLSSQL[Owner UPDATE policy + selected-column grant]
```

| Control | Implemented behavior |
| --- | --- |
| Authentication | `createCampaign` calls `supabase.auth.getUser()`; no user produces a failure response. `proxy.ts` runs `updateSession` for its matcher and the proxy redirects unauthenticated non-public routes to `/login`. |
| Insert RLS | `009_enable_rls_on_campaigns_table.sql` enables RLS; `010_create_insert_policy_for_campaigns_table.sql` allows authenticated inserts only when `auth.uid() = owner_id`. |
| Owner identity | The page submits no `owner_id`; the action derives it from `user.id`. The RLS condition rejects a mismatched owner for direct table access. |
| Required table grants | `013_grant_insert_in_campaigns_to_authenticated_users.sql` grants `INSERT`. `014` grants `SELECT`, and `015` constrains select rows to the authenticated owner. |
| Update privilege | `016` grants broad update, `017` revokes it, then `018` grants updates only for app metadata, `app_icon_url`, instructions, link, contact email, and status—not `owner_id`. `019` adds the owner-only update policy (`USING auth.uid() = owner_id`). |
| Storage insert policy | `011_create_insert_policy_for_campaign_icons_bucket.sql` allows authenticated object inserts only in `campaign-icons`, only when the first folder is an existing campaign ID owned by `auth.uid()`. |

## 7. Tools and Technologies

| Tool | Role in this implementation |
| --- | --- |
| Next.js App Router | Serves `/campaigns/create` and provides `useRouter` for post-create navigation. |
| Server Actions | `createCampaign(FormData)` performs the protected database/Storage work without an API route. |
| React Hook Form | Owns field values, submission state, dynamic values, and client error state. |
| Zod | Defines the shared form/action contract and validates strings, arrays, URLs, email, and `File` constraints. |
| `zodResolver` | Runs the shared Zod schema through RHF before `handleSubmit`. |
| Supabase Auth | Supplies the authenticated user whose ID becomes `owner_id`. |
| Supabase Postgres | Stores `campaigns`, generates the campaign UUID, and enforces table RLS/grants. |
| Supabase Storage | Receives the optional icon and returns the public URL used by `app_icon_url`. |
| `@supabase/ssr` | Creates the cookie-aware Supabase server client in `lib/supabase/server.ts`. |
| TypeScript | Uses `CreateCampaignInput`, inferred from Zod, for the RHF model and submit data. |
| shadcn/ui-style primitives | Provide the project's `Button`, `Input`, `Textarea`, field labels, descriptions, and error rendering. |
| `next/image` | Renders the local, unoptimized object-URL app-icon preview. |
| `lucide-react` | Supplies the form's select/remove/add/loading icons. |

## 8. Error Handling

| Condition | Implemented result |
| --- | --- |
| Client validation failure | Resolver stops submission and corresponding `FieldError` components render. |
| Unauthenticated action request | Returns `success: false` and “You must be logged in to create a campaign.” |
| Server validation failure | Returns a generic message plus `z.treeifyError(...).errors`; the current page displays the generic message, not per-field server errors. |
| Insert failure | Logs the Supabase error server-side; returns a generic creation failure. |
| Icon upload failure | Campaign remains created; returns success with an upload warning. |
| Icon URL update failure | Campaign remains created; returns success with a URL-save warning. |
| Unexpected rejected action call | Client catch block logs the error and renders a generic retry message. |

`form.formState.isSubmitting` disables the submit button and activates its loader/`aria-busy` state while the client submit handler is pending.

## 9. Current Limitations

| Verified current limitation | Consequence |
| --- | --- |
| Success/warning feedback is set immediately before `router.push`. | A user may not have time to read it before navigation. |
| Server Zod errors are returned but not applied with `form.setError`. | Server-side validation does not produce field-specific UI feedback. |
| No cleanup follows a successful upload with a failed DB URL update. | An orphaned Storage object can remain. |
| Storage key always ends in `icon.png`. | The key extension can disagree with permitted JPEG/WebP content, though the upload uses the real MIME type. |
| No inspected migration creates/configures `campaign-icons` or proves it is public. | The deployment must provide the bucket and public configuration expected by `getPublicUrl`. |
| Legacy Prisma/NextAuth creation files coexist with this flow. | Future maintenance must continue importing the active Supabase action/schema. |

These are observations and potential future work, not features introduced by this document.

## 10. Relevant Files

| File | Responsibility |
| --- | --- |
| [`app/campaigns/create/page.tsx`](../app/campaigns/create/page.tsx) | Active client form, RHF integration, image preview, `FormData`, feedback, and redirect. |
| [`features/campaigns/schema/campaign-schema.ts`](../features/campaigns/schema/campaign-schema.ts) | Active shared schema and inferred `CreateCampaignInput`. |
| [`features/campaigns/actions/create-campaign.ts`](../features/campaigns/actions/create-campaign.ts) | Active Supabase Server Action. |
| [`lib/supabase/server.ts`](../lib/supabase/server.ts) | Cookie-backed server Supabase client. |
| [`proxy.ts`](../proxy.ts), [`lib/supabase/proxy.ts`](../lib/supabase/proxy.ts) | Session refresh and protected-route redirect behavior. |
| [`components/ui/field.tsx`](../components/ui/field.tsx) | Project field/error primitives rendered by the form. |
| [`supabase/migrations/008_create_campaigns_table.sql`](../supabase/migrations/008_create_campaigns_table.sql) | Campaign schema and constraints. |
| [`supabase/migrations/009_enable_rls_on_campaigns_table.sql`](../supabase/migrations/009_enable_rls_on_campaigns_table.sql) through [`019_create_update_policy_in_campsigns.sql`](../supabase/migrations/019_create_update_policy_in_campsigns.sql) | Campaign RLS, grants, selected-column updates, and Storage insert policy. |
| [`package.json`](../package.json) | Declares RHF, resolver, Zod, Supabase, Next.js, and UI dependencies. |
