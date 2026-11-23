# Flymatas Aviation Varsity

The web app for [flymatasvarsity.com](https://flymatasvarsity.com), the fully online travel and tour training school of Flymatas Travels & Tours. It covers the public website, the student area, the tutor area and the admin area.

Built with **Next.js 16 (App Router)**, **React 19** and **Tailwind CSS 4**. Every screen follows the approved Varsity design, including the light/dark mode switch.

> This is the front end. Every screen is built and clickable, using demo data. Login, payments, course data and saving in the admin and tutor areas still need a backend.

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
