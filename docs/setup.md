# Setup Guide

## 1. Prerequisites

Before getting started, ensure you have:

- [Node.js](https://nodejs.org/) installed.
- npm (included with Node.js).
- A Supabase project.

## 2. Clone the Repository

```bash
git clone https://github.com/jeremiahUdom/Testas.git
cd Testas
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Environment Variables

Create a `.env.local` file in the project root and add the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_BASE_URL=
```

Get the Supabase URL and publishable key from your Supabase project's API settings.

Set `NEXT_PUBLIC_BASE_URL` to the application's base URL. For local development:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.