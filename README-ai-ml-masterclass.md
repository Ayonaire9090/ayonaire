# AI/ML Engineering Masterclass page (Next.js)

## Files
- app/(pages)/ai-ml-engineering-masterclass/page.tsx            -> the page (lists the sections in order)
- app/(pages)/ai-ml-engineering-masterclass/_components/        -> one file per section + the pop-up form
    content.ts          -> all the lesson / audience text and the date & time (edit copy here)
    styles.ts           -> shared Tailwind classes (heading, kicker, highlight, reveal animation)
    registration-*.tsx  -> pop-up form state + the form itself (posts to /api/register)
- schemas/masterclass-registration.ts -> form validation (zod)

## Add to the project
1. Copy the `app` and `schemas` folders from this zip into the root of the ayonaire repo
   (they merge into the existing folders; nothing existing is overwritten).
2. Run `npm run dev` and open http://localhost:3000/ai-ml-engineering-masterclass
3. Run `npx tsc --noEmit` before committing.
4. Commit on your own branch, e.g. `git checkout -b frontend/ai-ml-masterclass`.

## Still to fill in
All of these live in `_components/content.ts`:
- `masterclass.date` / `time`: set the next session date
- `instructor`: name, experience and photo path
- `policyLinks`: Privacy Policy / Terms URLs (each link stays hidden until it has one)

Other notes:
- The form saves to the Supabase `registrations` table through the existing /api/register route;
  it needs the Supabase environment variables to work (they're set on the live deployment).
