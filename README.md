# TMA — Testers Marketplace

TMA is a platform that connects Android app developers with testers.

Developers can publish testing campaigns for their Android applications, while testers can discover available campaigns and join them. Campaign owners can then access the email addresses of participating testers to coordinate testing through Google Play.

## Features

- **Authentication:** Sign up and log in using email and password or Google.
- **Campaign Discovery:** Browse available Android app testing campaigns.
- **Campaign Management:** Create, edit, close, and reopen campaigns.
- **Campaign Participation:** Join campaigns and manage participation status.
- **Tester Management:** View participating testers and access their email addresses.
- **Campaign Icons:** Upload and display application icons.
- **Dashboard:** Manage created campaigns and track joined campaigns.

## Tech Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide
- **Backend and Database:** Supabase
- **Authentication:** Supabase Auth
- **Database:** PostgreSQL
- **File Storage:** Supabase Storage

## Project Documentation

Technical documentation covering authentication, database design, Row Level Security (RLS), storage, and server-side operations can be found in the [`docs`](./docs) directory.

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project

### Installation

1. Clone the repository and navigate into the project directory.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and add the following environment variables:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
app/          # Application routes and layouts
components/   # Shared UI components
features/     # Feature-specific components, actions, and schemas
hooks/        # Custom React hooks
lib/          # Shared libraries and utilities
public/       # Static assets
services/     # Application services
supabase/     # Supabase configuration and migrations
types/        # TypeScript types
docs/         # Project documentation
```