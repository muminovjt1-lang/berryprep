# BerryPrep

BerryPrep is an independent Digital SAT Math prep app using Next.js App Router, TypeScript, Tailwind, KaTeX, and Supabase. It includes 97 original practice questions and four adaptive test forms with two 35-minute modules.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. With Supabase settings unset, the setup banner appears and guests can still practice and complete the mock. A Next.js server is required to grade answers in both modes.

## Enable accounts and analytics

1. Create or open a Supabase project. Run [`supabase/schema.sql`](supabase/schema.sql) in its **SQL Editor** as the database owner. It creates the tables and access policies, backfills existing auth users, seeds private grading keys, and configures private Realtime events.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` to the project URL and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the publishable key or legacy anon key. Set `NEXT_PUBLIC_SITE_URL` to the canonical app origin. The app uses the public key and each user's verified session. Keep service-role and secret keys out of public settings.
3. In **Authentication → URL Configuration**, set the Site URL to your app origin. Add the full callback URLs you use, such as `http://localhost:3000/auth/callback` and `https://your-domain.com/auth/callback`, to the redirect allowlist. Enable the email provider and email confirmation. Create a test account at `/register` and confirm its email. The default email flow uses the same browser for signup and confirmation. For confirmation on another device, use `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}` as the link in the Confirm signup email template.
4. To promote an account, take its UUID from **Authentication → Users**. In the SQL Editor, run the following statement after replacing the example UUID.

   ```sql
   update public.profiles
   set role = 'admin'
   where id = '00000000-0000-0000-0000-000000000000'::uuid;
   ```

5. Sign in. **Admin** opens the dashboard. Use an admin account and a separate student account to verify that a scored student submission updates the dashboard. Private Broadcast sends a data-free refresh signal. The dashboard refreshes every 30 seconds while visible when the subscription is unavailable.

## Practice and imports

- Guest sessions and in-progress work are stored by browser and site origin. Signed-in students also send scored answers to Supabase. The mock unlocks feedback for submitted answers after the full test is turned in. Analytics count submitted student answers, including retries, and calculate today in Asia/Tashkent time. Reported time spent is an estimate from the browser.
- In **Admin → Import questions**, use **Load example** to see both JSON formats. Supply a unique `id`, a supported `domain`, a `difficulty` of `Easy`, `Medium`, or `Hard`, a `prompt`, and an `explanation` array. Use `type: "mcq"` with four `choices` and a zero-based numeric `answer`, or `type: "spr"` with a numeric answer string. Wrap inline math in dollar signs and display math in double dollar signs. Escape LaTeX backslashes in JSON, for example `"$\\\\frac{3}{4}$"`.
- Imported questions are available to signed-in students. The importer previews the submitted content and replaces matching IDs only when the admin explicitly selects that option.
- When changing the built-in questions or their answers, run `npm run sync:answer-keys` and reapply the updated schema before deploying. The production build checks that the generated database grading keys match the app.

## Verify and deploy

```sh
npm run typecheck
npm run build
npm start
```

On Vercel, select the Next.js preset and Node.js 22 or newer. Use `berryprep` as the root if the project is inside a larger repository. Set the Supabase and canonical site variables before building, then add the deployed callback URL to Supabase's allowlist. Restart or redeploy after changing the variables.

Auth and grading endpoints use capped browser requests and per-instance rate limits, plus Supabase Auth limits and a database-backed per-user submission cap. For a multi-instance deployment that needs a single global guest or auth quota, configure one at the hosting layer. The Next.js 16 proxy refreshes sessions. Admin routes verify the role on the server and use database RLS.

## Study workspace and adaptive tests

The study workspace is at `/dashboard`. The Question Bank has 97 original SAT-style practice questions across 14 focus skills. Drops and bonus sets draw from the catalog. Guests can use the built-in catalog and tests. Signed-in users also have access to imported questions and can submit feedback.

Each adaptive form contains a 22-question first module and two alternative 22-question second modules. A Module 1 score of at least 65% unlocks the hard route. The server determines the route and releases worked solutions for submitted answers after grading. Score estimates are BerryPrep practice estimates based on difficulty and routing. College Board uses its own scoring methodology.

Reapply the updated `supabase/schema.sql` before using the new question bank for signed-in analytics or viewing feedback. The schema seeds the new answer keys and creates the restricted `feedback_reports` table. In Admin, choose **Feedback** to view submitted reports. Until the new keys are installed, affected results remain available in the originating browser with a sync notice.

Drafts, mistake review, results, and theme settings are kept in browser storage. Logged-in attempts that can be synchronized also feed the Supabase admin analytics. Auto theme follows the device's local clock and switches to dark mode at 19:00.

## BerryPrep 3.0 progress sync

Reapply `supabase/schema.sql` in the Supabase SQL Editor. It creates account-private progress storage with revision checks and adds the keys for the 2025 adaptive form. Client state still saves locally and remains usable if the database migration or network is unavailable. Question grading and admin analytics continue to use the separate server-verified attempts ledger.

Browser performance tools expose `berryprep:tab` and `berryprep:question` measures in milliseconds. These measure from a local navigation request through the committed UI, excluding sign-in, initial loading, and grading requests.

## BerryPrep 4.0 exam and admin tools

Reapply `supabase/schema.sql` to install the admin student inspector, report resolution, and question figure storage. Existing question issues that include a question ID in their original message are linked during the migration. Sign in as an admin to inspect accounts and reports. Attempts and scoring still use the server-verified ledger.

Add the deployed `/auth/reset` URL to the Supabase Auth redirect allowlist and use the usual Supabase password recovery template with `{{ .ConfirmationURL }}`. Admin reset requests send a link to the student's registered address, and the student chooses the new password.

In Admin Import, choose one figure format per question. Use `image_url` (HTTPS) with `figure_alt`, or use `graph` with `x` and `y` ranges, a `points` array, and descriptive `alt` text. Choose **Load example** for a graph you can preview before saving.

In an exam, press A–D to select an option, Left or Right Arrow to navigate, or M to toggle the review flag. The shortcuts are paused while text inputs or dialogs are in use.

### Account settings

Apply the current schema before testing name changes. It grants authenticated users permission to update only their own profile name and keeps name edits made through Supabase Auth in sync with the profile table. The **Reset by email** action uses the same `/auth/reset` allowlist entry and recovery template as the admin reset flow.

### BerryPrep 6.2

Apply the complete current `supabase/schema.sql` after deployment. It adds account goals, anonymous weekly leaderboard aggregates for signed-in students, and grading keys for all six adaptive tests. Existing Drop URLs and test IDs remain valid. Guests can save a goal in this browser and practice without Supabase.

### November 2026 question-library migration

Run the existing baseline schema first for a fresh project, then run `supabase/migrations/20261128_berryprep_full_update.sql` in Supabase SQL Editor. The migration adds question provenance, test metadata, the dated catalog reader, and ten curated questions from the supplied books. Dates reflect the books’ labels. The Hard Book entries have no stated exam month or year. Bundled copies support guest study. Hosted attempt tracking for those ten rows becomes available after the migration runs.


### Full Mathbook seed

Run `supabase/schema.sql` for a fresh database, then open `supabase/seed_all_mathbook_questions.sql` in the SQL Editor and run it. The seed includes `supabase/migrations/20261128_berryprep_complete_fix.sql` and keeps copies of questionable or duplicate source entries in the private audit table. The app serves the generated WebP question images from `public/mathbook-items/`. Keep those assets with the release. Difficulty for unlabelled Mathbook items is a heuristic. The books supply answer keys, while detailed worked examples are limited to the curated starter set.

To regenerate the corpus, run `scripts/extract-mathbooks.py` with the three original PDF paths using `--v2`, `--v3`, and `--hard`, then run `node scripts/build-mathbook-seed.mjs`. The parser requires Python with PyMuPDF and Pillow plus Poppler’s `pdftotext`. The Admin Import page accepts a JSON array, CSV with the JSON field names as headers, or a single literal `INSERT INTO public.custom_questions (... ) VALUES ...`. CSV lists use JSON arrays. SQL imports are parsed into question data and sent through the same validated import endpoint. A Drop assignment updates source month metadata and makes the row eligible for that Drop’s practice pool.
