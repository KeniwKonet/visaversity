# Flymatas Aviation Varsity

The web app for [flymatasvarsity.com](https://flymatasvarsity.com), the fully online travel and tour training school of Flymatas Travels & Tours. It covers the public website, the student area, the tutor area and the admin area.

Built with **Next.js 16 (App Router)**, **React 19** and **Tailwind CSS 4**. Every screen follows the approved Varsity design, including the light/dark mode switch.

> The app runs on **Supabase** (database, sign-in, file storage) and sends email through **ZeptoMail**. Payments are bank transfers that an admin confirms. Without Supabase keys the site still runs, showing the original demo data, so the design can be previewed anywhere.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages

| Area | Route | Screen |
| --- | --- | --- |
| Public | `/` | Home: cabin-window hero, scrolling course tickets, routes, flagship boarding passes, flight plan |
| | `/courses` | All 10 courses with filters |
| | `/courses/detail` | Course detail |
| | `/checkout`, `/checkout/success` | Checkout (₦ or $) and order confirmation |
| | `/login` | Log in and register |
| | `/about`, `/contact`, `/blog` | About, contact, blog |
| | `/verify` | Certificate verification |
| | `/instructor` | Instructor profile |
| | `/certificate` | Printable certificate (A4 landscape) |
| Student | `/dashboard` | Student dashboard |
| | `/dashboard/courses` | My courses (boarding-pass cards) |
| | `/dashboard/profile` | Profile and settings |
| | `/learn`, `/learn/quiz` | Lesson player and quiz |
| Tutor | `/tutor` | Tutor overview |
| | `/tutor/builder` | Course builder |
| | `/tutor/quizzes` | Quiz builder |
| | `/tutor/students` | Students |
| | `/tutor/earnings` | Earnings and payouts |
| Admin | `/admin` | Admin overview |
| | `/admin/courses`, `/admin/users`, `/admin/orders` | Courses, users and orders |
| | `/admin/marketing`, `/admin/settings` | Coupons and campaigns, site settings |

Any unknown URL shows the custom 404 page.

## Project structure

```
src/
  app/                 routes (one page.js per route), layout, global styles
    design.css         the design system styles (colours, cards, animations, light/dark theme)
    globals.css        Tailwind theme and utilities plus brand tokens
  screens/             one component per screen
public/assets/         logos, founder photo and course flyers
```

Each file in `src/screens` is a client component. Its state and derived values sit in the small `Logic` class at the top of the file: the initial state, what each button does, and the lists the screen renders. The markup below it reads from `v`. To connect real data, replace the demo arrays in `renderVals()` with data from your API.

## Styling

- The look comes from `src/app/design.css`, so screens match the design pixel for pixel.
- Tailwind utilities and brand colour tokens are available for new work, for example `bg-brand-pink`, `text-varsity-cyan` and `font-mono`.
- Tailwind's reset (preflight) is switched off on purpose, so it doesn't change the designed styles.
- Fonts (Outfit and Martian Mono) are self-hosted through `@fontsource`, so no request goes to Google Fonts.

## Deploying

The app deploys to Vercel with no extra setup: import the repo and use the default Next.js settings.


## Backend

| Piece | What it does |
| --- | --- |
| Supabase Auth | Email and password sign-up, log-in, password reset. Roles: `student` (default), `tutor`, `admin`. |
| Supabase Postgres | Courses, modules, lessons, quizzes, orders, enrolments, progress, certificates, blog, messages, settings. Every table has row level security. |
| Supabase Storage | `avatars` and `course-covers` (public), `lesson-files` (enrolled students only), `payment-proofs` (owner and admins only). |
| ZeptoMail | Welcome, order and bank details, payment confirmed or rejected, certificate issued, contact replies, tutor approval, admin alerts. |
| Next.js server actions | All writes go through `src/app/actions/*`. Each one checks the role again; the database checks it a third time. |

### How a sale works

1. A student picks a course and places an order (`create_order` works out the price on the server, in ₦ or $, with any coupon).
2. They get the bank details on screen and by email, transfer the money and upload the receipt.
3. Admin → Orders → **Check payment** shows it. Admin views the receipt and clicks **Confirm**.
4. The student is enrolled and emailed. They learn, pass the quizzes and claim a certificate, which anyone can check on `/verify`.

### Set up (once)

1. **Supabase project.** Create one at supabase.com. In **SQL Editor**, run `supabase/setup.sql` (or apply `supabase/migrations/` in order with the Supabase CLI). This creates the tables, security rules, storage buckets and the current 10 courses.
2. **Auth URLs.** Authentication → URL Configuration: Site URL `https://flymatasvarsity.com`; add redirect URLs `https://flymatasvarsity.com/auth/confirm` and `https://visaversity.theorbits.app/auth/confirm`.
3. **Auth emails through ZeptoMail.** Authentication → Emails → SMTP settings: host `smtp.zeptomail.com`, port `587`, username `emailapikey`, password = the Mail Agent's SMTP password, sender = your verified address. (Supabase's built-in mailer is heavily rate-limited, so this matters.)
4. **Environment variables** on Orbits (and in `.env.local` for development). Copy `.env.example` and fill it in.
5. **First admin.** Sign up on the site, then in Supabase SQL Editor run:
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
6. **Bank details.** Log in as admin → Settings → Payments, and enter the account students should pay into. Fill in the prices for the courses marked "Coming soon" under Admin → Courses → Edit.

### Deploying on Orbits

It is a standard Next.js app: build with `npm run build`, start with `npm start` (Node 20.9+). Add the variables from `.env.example` in the Orbits project settings and redeploy. `NEXT_PUBLIC_*` values are read at build time, so redeploy after changing them.

### Where things live

```
supabase/migrations/   schema, security rules and RPCs, seed data
src/lib/               Supabase clients, data loaders, email
src/app/actions/       server actions (auth, orders, learning, profile, tutor, admin, public forms)
src/components/live/   the working tutor and admin panels
src/screens/           the screens converted from the design
```

> The screens in `src/screens/` now carry backend wiring, so they should be edited here directly rather than regenerated from the design canvas.
