# Al Rehman Education Academy, Kohla

Next.js 15 App Router website with public admission form, Sanity CMS, and protected admin panel.

## Setup

1. Install Node.js 20 or later and run `npm install`.
2. Create a Sanity project at <https://www.sanity.io/manage>.
3. Create a production dataset.
4. In `.env.local`, set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `NEXT_PUBLIC_SANITY_API_VERSION`.
5. In Sanity project API settings, create an Editor or token with write access and set `SANITY_API_WRITE_TOKEN`.
6. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and a long random `JWT_SECRET`.
7. Run `npm run dev` and open <http://localhost:3000>.
8. Open <http://localhost:3000/studio> to manage students and site settings.

The first successful admin login uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` to create the Sanity admin credentials document. The password is stored as a bcrypt hash. After initialization, change the email and password from Admin > Settings; Sanity credentials become authoritative and the environment credentials are only used to bootstrap a missing account.

## Scripts

- `npm run dev` - local development server
- `npm run build` - production build
- `npm run start` - production server

## Deployment

Deploy to Vercel and add all `.env.local` variables in Project Settings. Set `NEXT_PUBLIC_SITE_URL` to the production HTTPS domain. In Sanity, add the Vercel domain and `http://localhost:3000` to CORS origins when browser Studio access is needed.

## Routes

- `/` public home
- `/about` public about
- `/admission` public admission form
- `/studio` embedded Sanity Studio
- `/admin/login` admin login
- `/admin` dashboard
- `/admin/students` student management
- `/admin/settings` site settings
