# Storage Documentation

## 1. Overview

TMA uses Supabase Storage to store campaign app icons.

The application uses one public storage bucket: `campaign-icons`.

## 2. Bucket Configuration

| Setting | Value |
|---|---|
| Bucket name | `campaign-icons` |
| Public | Yes |
| File size limit | 2 MB |
| Allowed MIME types | PNG, JPEG, WebP |

The bucket is public so campaign icons can be displayed on public campaign listings and detail pages without requiring authentication.

The file size and MIME type restrictions help limit uploads to reasonably sized image files in supported formats.

## 3. File Organization

Campaign icons are stored using the campaign ID as the folder name.

**Storage path:**

```text
campaign-icons/{campaign.id}/icon.png
```

This structure allows Storage policies to identify the campaign associated with an uploaded file and verify ownership.

## 4. Storage Policies

Storage policies control which users can upload, view, update and delete campaign icons.

| Policy | Operation | What it allows | Why we need it |
|---|---|---|---|
| Users can upload icons for their own campaigns | INSERT | Campaign owners can upload icons into their campaign's folder. | Prevents users from uploading icons for campaigns they don't own. |
| Campaign owners can view their icons | SELECT | Authenticated owners can perform permitted Storage read operations on their campaign objects | Restricts operations such as listing objects to campaign owners. |
| Campaign owners can update their icons | UPDATE | Owners can update objects belonging to their campaigns. | Prevents other users from replacing campaign icons. |
| Campaign owners can delete their icons | DELETE | Owners can delete objects belonging to their campaigns. | Prevents other users from deleting campaign icons. |

The policies extract the campaign ID from the object's storage path, then verify that the authenticated user owns the corresponding campaign.

## 5. Public Access

Although the bucket is public, authenticated users must still satisfy the relevant Storage policies for operations such as uploading, updating and deleting objects.

Public bucket access allows anyone with an object's URL to retrieve it without authentication.

## 6. Policy Cleanup

Two INSERT policies were initially defined for campaign icon uploads. Since both enforce the same ownership requirement, the redundant policy was removed, leaving one INSERT policy.