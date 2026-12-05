# Shohayota

Shohayota is a community-driven platform where people can create, join and track social service events in their own neighbourhood, from winter clothes drives to plantation days.

**Live site:** https://shohayota-client.vercel.app

**Server repository:** https://github.com/Maruf-183/shohayota-server

## Features

- Sign up and log in with email and password, or continue with GitHub
- Password rules enforced at registration (uppercase, lowercase and at least 6 characters) with clear error toasts
- Create events with a title, description, type, thumbnail, location and a future date
- Browse upcoming events with search by title or location and a filter by event type
- Join an event with one click and see all joined events sorted by date
- Manage your own events: update or delete them, and only the creator can do so
- Light and dark theme toggle that applies to the whole app
- Loading skeletons across the app, and private pages that stay open after a reload

## Tech stack

Next.js (App Router), shadcn/ui, Tailwind CSS, BetterAuth with the MongoDB adapter, JWT, Express, MongoDB Atlas, deployed on Vercel.

## Running locally

1. Install the dependencies with `npm install`
2. Create a `.env.local` file with these variables: `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `MONGODB_URI`, `DB_NAME`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`
3. Start the app with `npm run dev`

The API lives in the server repository linked above and needs to be running as well.