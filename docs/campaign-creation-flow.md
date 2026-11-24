# Campaign Creation Flow

## 1. Overview

The active campaign creation route is `app/campaigns/create/page.tsx`. It is a client component that collects campaign details with React Hook Form, validates them with the `createCampaignSchema` in `features/campaigns/schema/campaign-schema.ts`, builds a `FormData` payload, and invokes the Server Action in `features/campaigns/actions/create-campaign.ts`.

The Server Action establishes a cookie-backed Supabase server client, confirms the authenticated user, validates the `FormData` again with the same schema, inserts a row in `public.campaigns`, and optionally uploads the selected icon to the `campaign-icons` Storage bucket. The browser then navigates to the new campaign's dashboard page.

There is also a legacy Prisma/NextAuth implementation in `features/campaigns/components/form.tsx` and `features/campaigns/actions/createCampaign.ts`. It uses `lib/validation/campaign.ts`, is re-exported by `features/campaigns/actions/index.ts`, and has a different field set. **It is not imported by the active `app/campaigns/create/page.tsx` route and is not the flow documented below.**

```text
Browser: /campaigns/create
  │
  ├─ React Hook Form + createCampaignSchema (client-side validation)
  ├─ FormData (including optional File)
  ▼
Server Action: features/campaigns/actions/create-campaign.ts
  ├─ Supabase Auth: getUser()
  ├─ createCampaignSchema.safeParse() (server-side validation)
  ├─ INSERT public.campaigns → select id
  ├─ optional: upload <campaign-id>/icon.png to Storage
  ├─ optional: update campaigns.app_icon_url
  ▼
Client feedback + router.push(/dashboard/campaigns/created/<id>)
```

## 2. Architecture and Technologies

### Next.js App Router and Server Actions

- `app/campaigns/create/page.tsx` is an App Router route. It has a top-level `"use client"` directive because it owns browser state, file selection, React Hook Form, and router navigation.
- `features/campaigns/actions/create-campaign.ts` has `"use server"`. Its exported `createCampaign(formData)` function runs on the server when called from the client component. It is not an API route or a server action attached directly to the form's `action` attribute.
- `useRouter` from `next/navigation` redirects the browser after a successful action result.

### React Hook Form, Zod, and `@hookform/resolvers`

- `useForm<CreateCampaignInput>` owns the active form values and `formState`, including `isSubmitting` and field errors.
- `zodResolver(createCampaignSchema)` connects React Hook Form to the Zod schema so submit-time client validation runs before `handleSubmit` invokes `createCampaign`.
- `useWatch` observes `description` for the character counter and `instructions` for rendering and editing the dynamic list.
- `form.register` connects the standard text, URL, email, and instruction inputs to form state. `form.setValue` updates the custom file and dynamic instruction values.
- Zod supplies the inferred `CreateCampaignInput` type, keeping the form's TypeScript shape aligned with its validation schema.

### Supabase and `@supabase/ssr`

- `lib/supabase/server.ts` creates a per-request `createServerClient` from `@supabase/ssr`. It receives the current Next.js cookie store and implements Supabase's `getAll`/`setAll` cookie hooks.
- The Server Action calls `supabase.auth.getUser()` to get the authoritative authenticated user for the request.
- The same Supabase client writes the campaign to Postgres through `.from("campaigns")` and accesses Storage through `.storage.from("campaign-icons")`.
- The configuration reads the public Supabase URL and publishable key from environment variables. Their values are not stored in or exposed by this document.

### UI and supporting libraries

- The form uses the project's shadcn-style components in `components/ui/`: `Button`, `Input`, `Textarea`, and field primitives such as `Field`, `FieldLabel`, `FieldDescription`, and `FieldError`.
- `lucide-react` provides the iconography for image selection, removal, loading, and instruction controls.
- `next/image` renders the local object-URL preview with `unoptimized`, appropriate because the source is a browser-created `blob:` URL rather than an application image route.

## 3. Campaign Creation Flow

1. **Open the page.** A user visits `/campaigns/create`, rendered by `app/campaigns/create/page.tsx`. The component initializes React Hook Form with these defaults:

   ```ts
   {
     appName: "",
     appIcon: null,
     description: "",
     instructions: [""],
     testingLink: "",
     contactEmail: "",
   }
   ```

   The one empty instruction ensures there is always at least one input row.

2. **Enter form data.** Standard fields are registered with React Hook Form. The instruction list is displayed from `useWatch`; users can append an empty item or remove an item. `removeInstruction` returns early when there is only one item, so the UI never removes the final instruction field.

3. **Select an app icon.** The visually hidden file input accepts image MIME types. `selectIcon` obtains the chosen `File`, stores the file itself in RHF under `appIcon`, and creates an object URL strictly for previewing it. Replacing or removing an icon revokes the prior object URL; an effect also revokes the current URL on cleanup. Removing the icon resets the form value to `null` and clears the native input.

4. **Client-side validation.** The `<form>` calls `form.handleSubmit(handleSubmit)`. RHF runs the Zod resolver first. If validation fails, `handleSubmit` is not called and errors from `form.formState.errors` are rendered beside the corresponding fields.

5. **Build `FormData`.** `handleSubmit(data)` appends scalar values once, appends every instruction with the repeated key `instructions`, and appends the optional `File` under `appIcon` only when one exists.

6. **Call the Server Action.** `await createCampaign(formData)` calls `features/campaigns/actions/create-campaign.ts`. The action reads request cookies, creates a Supabase server client, and calls `supabase.auth.getUser()`.

7. **Authenticate server-side.** If Supabase returns an error or no user, the action returns `{ success: false, message: "You must be logged in to create a campaign." }`. The client displays that message as error feedback. This check is still necessary even though the project's Supabase proxy redirects unauthenticated users for non-public routes.

8. **Validate server-side.** The action reconstructs the same named object from `FormData` and runs `createCampaignSchema.safeParse`. A validation failure returns `success: false`, a generic message, and a Zod error tree. The current page displays the generic returned message but does not map server error details back into RHF field errors.

9. **Insert the campaign.** The action inserts into `campaigns` with `owner_id: user.id`, the validated values, and `app_icon_url: null`, then calls `.select("id").single()`. This returns the database-generated UUID in `campaign.id`; no client-provided ID is used.

10. **Optionally upload the icon.** If `campaignData.appIcon` is not null, the action uploads that `File` to the `campaign-icons` bucket at `${campaign.id}/icon.png` with the selected file's MIME type and `upsert: false`.

11. **Persist the icon URL.** If upload succeeds, the action calls `getPublicUrl(filePath)`, then updates the inserted row where `id` equals the returned campaign ID, setting `app_icon_url` to that public URL.

12. **Respond and navigate.** A successful action returns `success`, a message, `campaignId`, and an optional warning. The page briefly assigns success or warning feedback and immediately calls `router.push(`/dashboard/campaigns/created/${result.campaignId}`)`. Action failures remain on the form and appear as error feedback; an unexpected rejected call is caught and shown as “Something went wrong. Please try again.”

## 4. Form Fields and Validation Rules

The active client and server both import `createCampaignSchema` from `features/campaigns/schema/campaign-schema.ts`.

| Field | Default / UI behavior | Schema rule |
| --- | --- | --- |
| `appName` | Empty string; required text input | Trimmed string with at least one character. |
| `appIcon` | `null`; optional file input and preview | `null` or a `File`; at most 2 MiB; MIME type must be `image/png`, `image/jpeg`, or `image/webp`. |
| `description` | Empty string; textarea with a 500-character UI maximum | Trimmed, non-empty string, maximum 500 characters. |
| `instructions` | One empty string; add/remove controls | Array with at least one item; every item must be a non-empty trimmed string. |
| `testingLink` | Empty string; URL input | Non-empty valid URL whose protocol is specifically `https:`. |
| `contactEmail` | Empty string; email input | Trimmed valid email address and non-empty value. |

The input's `accept="image/*"`, URL/email input types, `required` attributes, and textarea `maxLength` improve browser UX, but the schema is the validation authority. Client validation provides immediate field-level feedback and avoids an unnecessary server request. The Server Action re-validates the reconstructed `FormData` because client state and browser constraints can be bypassed or altered. In particular, the schema checks the optional icon's `File` identity, size, and MIME type on both paths.

## 5. Database Operations

### Campaign table

`supabase/migrations/008_create_campaigns_table.sql` creates `public.campaigns` with:

- UUID `id`, generated by `gen_random_uuid()` and used for both the returned campaign ID and icon path.
- Required `owner_id`, referencing `public.profiles(id)` with cascade deletion.
- Required app name, description, instructions, testing link, and contact email fields.
- `instructions` as `text[]`, constrained to have at least one element and no exact empty-string element.
- `status` constrained to `open` or `closed`, defaulting to `open`.
- `created_at` and `updated_at` default timestamps.

`app_icon_url` was originally `NOT NULL`, but `supabase/migrations/012_drop_not_null_from_app_icon_url_in_campaigns_table.sql` removes that constraint. This makes the action's initial `null` value and its optional icon flow valid.

### Insert and campaign ID

The active action runs:

```ts
supabase
  .from("campaigns")
  .insert({ owner_id: user.id, /* validated campaign data */ })
  .select("id")
  .single()
```

The insert must succeed before an icon can be uploaded because the generated `campaign.id` is part of the Storage path and is later reused for the icon URL update. An insert error is logged on the server and returns “Unable to create your campaign. Please try again.”

## 6. App Icon Upload Flow

1. The page keeps the selected file as the `appIcon` RHF value, not as a URL. The object URL is preview-only and is revoked when it is replaced, removed, or the component unmounts.
2. After the campaign insert, the Server Action builds the deterministic key `<campaign UUID>/icon.png`.
3. `supabase.storage.from("campaign-icons").upload(...)` writes the `File` with its detected `File.type`, without upsert support.
4. On success, `.getPublicUrl(filePath)` derives the bucket's public URL. The returned URL is stored in `campaigns.app_icon_url` by an update filtered to the campaign ID.
5. On upload failure, the campaign remains created with a null icon URL and the action returns a warning. On URL-update failure, the object may remain in Storage but the campaign row remains without the URL; the action also returns a warning.

The repository contains an insert policy for the bucket but no migration that creates the `campaign-icons` bucket or marks it public. `getPublicUrl` is therefore an implementation assumption: the bucket must exist and be configured for public serving outside the migrations inspected here.

## 7. Authentication and Security

### Authentication and ownership

- The action derives ownership from `supabase.auth.getUser()` and always inserts `owner_id: user.id`. The browser never supplies an `owner_id` field.
- `supabase/migrations/009_enable_rls_on_campaigns_table.sql` enables RLS.
- `supabase/migrations/010_create_insert_policy_for_campaigns_table.sql` permits authenticated inserts only when `auth.uid() = owner_id`.
- `supabase/migrations/013_grant_insert_in_campaigns_to_authenticated_users.sql` grants authenticated users the table-level `INSERT` privilege needed in addition to the policy.
- Consequently, a direct client request cannot insert a campaign owned by another user: the action does not accept an owner ID, and the RLS check rejects a mismatched ID.

### Reads and updates

- `supabase/migrations/014_grant_select_in_campaigns_to_auth_users.sql` and `015_users_can_view_their_own_campsigns.sql` grant and RLS-limit `SELECT` to campaigns whose `owner_id` matches `auth.uid()`.
- `016_grant_update_access_to_campaign_owner.sql` grants broad update access, but `017_revoke_update_grant_on_campaigns_table.sql` revokes it.
- `018_grant_update_permission_on_select_cols_in_campaigns.sql` then grants `UPDATE` only for app metadata, icon URL, instructions, testing link, contact email, and status; it does not grant updates to `owner_id`.
- `019_create_update_policy_in_campsigns.sql` creates an owner-only update policy using `auth.uid() = owner_id`. The migration has a `USING` condition and does not declare an explicit `WITH CHECK` clause.

### Storage

`011_create_insert_policy_for_campaign_icons_bucket.sql` allows authenticated inserts into `storage.objects` only when all of these are true:

- `bucket_id` is `campaign-icons`;
- the first storage folder segment equals an existing `campaigns.id`; and
- that campaign's `owner_id` equals `auth.uid()`.

Because the action inserts the campaign before upload and uses `${campaign.id}/icon.png`, its path matches that policy. No bucket-creation migration, public-read policy, object `SELECT` policy, object update/delete policy, or Storage cleanup behavior was found in the inspected migrations; none should be assumed to exist.

## 8. Error Handling

| Situation | Current behavior |
| --- | --- |
| User is unauthenticated | The proxy may redirect protected routes to `/login`; independently, the action returns an error response if `getUser()` has no user or errors. |
| Client validation fails | `zodResolver` prevents `handleSubmit`; RHF field errors render with `FieldError`. |
| Server validation fails | The action returns a generic error message plus a Zod error tree. The active page shows the generic message only. |
| Campaign insert fails | The server logs the Supabase error message and returns a generic failure response; the page shows it. |
| Icon upload fails | The campaign is retained; action returns success with a warning that the icon could not upload. |
| Icon URL update fails | The campaign is retained; action returns success with a warning that the icon could not be saved. The uploaded object is not removed. |
| Unexpected client-side exception | `handleSubmit` catches it, logs to the browser console, and shows a generic error message. |

The submission button uses `form.formState.isSubmitting`, disables while the async handler is running, sets `aria-busy`, and swaps in a loader icon.

## 9. Current Limitations and Future Considerations

The following are observations of the current implementation, not changes made by this document:

- The page sets success/warning feedback immediately before navigating. In normal operation, the destination navigation is likely to occur before the feedback can be meaningfully read.
- Server validation errors are returned as `errors` but are not passed to `form.setError`; only the generic server error is shown after a server-side validation failure.
- If Storage upload succeeds and saving `app_icon_url` fails, the file can be left orphaned because no cleanup is attempted.
- The fixed `.png` filename does not reflect JPEG/WebP input, although the Storage `contentType` does preserve the input MIME type.
- The inspected migrations establish the icon object insert policy but do not create or configure the bucket. Deployment must ensure the bucket exists and its public-access configuration supports the later `getPublicUrl` usage.
- Two competing campaign creation implementations and two schemas remain in the repository. The current route uses the Supabase action and `features/campaigns/schema/campaign-schema.ts`; maintainers should avoid accidentally importing the legacy Prisma implementation.
- The current route itself has no page-level auth redirect. It relies on the proxy behavior and, critically, the action's server-side authentication check.

## 10. Relevant Files and Their Responsibilities

| File | Responsibility in the active flow |
| --- | --- |
| `app/campaigns/create/page.tsx` | Client route; RHF setup, client validation, dynamic instructions, `File` preview/lifecycle, `FormData` creation, feedback, and post-success navigation. |
| `features/campaigns/schema/campaign-schema.ts` | Shared Zod validation contract and `CreateCampaignInput` type for the current form/action pair. |
| `features/campaigns/actions/create-campaign.ts` | Active Server Action; authenticated Supabase access, repeated validation, campaign insert, optional storage upload and URL update, structured response. |
| `lib/supabase/server.ts` | Cookie-aware Supabase server client factory used by the action. |
| `lib/supabase/proxy.ts` | Refreshes Supabase session cookies and redirects unauthenticated requests outside configured public routes. |
| `components/ui/{button,input,textarea,field}.tsx` | Reusable project UI primitives and accessible error presentation used by the form. |
| `supabase/migrations/008_create_campaigns_table.sql` | Base `campaigns` table definition and constraints. |
| `supabase/migrations/009_enable_rls_on_campaigns_table.sql` | Enables RLS on `campaigns`. |
| `supabase/migrations/010_create_insert_policy_for_campaigns_table.sql` | Owner-matching campaign insert policy. |
| `supabase/migrations/011_create_insert_policy_for_campaign_icons_bucket.sql` | Owner-bound Storage object insert policy for campaign icon paths. |
| `supabase/migrations/012_drop_not_null_from_app_icon_url_in_campaigns_table.sql` | Allows a campaign to be created without an icon URL. |
| `supabase/migrations/013_grant_insert_in_campaigns_to_authenticated_users.sql` through `019_create_update_policy_in_campsigns.sql` | Table grants plus owner-scoped read/update policies and limited update columns. |
| `package.json` | Declares the active dependencies: Next.js, React Hook Form, `@hookform/resolvers`, Zod, Supabase SSR/client packages, and UI dependencies. |

### Legacy files not used by the active route

- `features/campaigns/components/form.tsx`
- `features/campaigns/actions/createCampaign.ts`
- `lib/validation/campaign.ts`
- `features/campaigns/components/app-icon-picker.tsx`

These follow a separate Prisma/NextAuth/UploadThing-oriented design. They are relevant only as legacy code and should not be read as part of the active Supabase campaign creation flow.
