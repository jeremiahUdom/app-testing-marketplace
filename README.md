# TMA — Testers Marketplace

TMA (Testing Marketplace for Applications) is a marketplace that connects app developers with testers. Developers can publish testing campaigns, while testers can discover available campaigns and join them.

# TMA — Testers Marketplace

**Live application:** https://app-testing-marketplace.vercel.app/

## Features

- **Campaign publishing:** Create, edit, close, and reopen testing campaigns.
- **Campaign discovery:** Browse available campaigns and view campaign details.
- **Campaign participation:** Join campaigns, leave them, and mark participation as completed.
- **Tester management:** Campaign owners can view participating testers and their email addresses.
- **Authentication:** Sign up and log in using email/password or Google.

## Tech Stack

- Next.js
- TypeScript
- Supabase (Auth, PostgreSQL, and Storage)
- Tailwind CSS
- shadcn/ui
- Zod
- Lucide React

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project

### Installation

Clone the repository:

```bash
git clone https://github.com/jeremiahUdom/Testas.git
cd Testas
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Get the Supabase URL and publishable key from your Supabase project's API settings.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Documentation

Project documentation is available in the [`docs`](./docs) directory:

- [Overview](./docs/overview.md)
- [Authentication](./docs/authentication.md)
- [Database](./docs/database.md)
- [Setup Guide](./docs/setup.md)