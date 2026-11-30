# Supabase setup for a course offering

The course runs in a Supabase project that is **shared with other projects**. Each course offering gets its own namespace so it can never read or change anything else in that project. `create-course.sql` creates the namespace; run it once per offering.

| Thing | Name for Spring 2027 | Purpose |
|---|---|---|
| Course key | `cogeng_wilm_s27` | Prefix for everything below |
| Schema | `cogeng_wilm_s27` | Every table for this course |
| Role `…_owner` | `cogeng_wilm_s27_owner` | Owns the schema; runs migrations only (local machine or CI, never the deployed app) |
| Role `…_app` | `cogeng_wilm_s27_app` | The deployed app; can read and write rows in the course schema and nothing else; cannot bypass row-level security |
| Buckets | `cogeng-wilm-s27-recordings`, `cogeng-wilm-s27-files` | Private; served through signed URLs |

## Creating a new course offering

1. Choose a course key: course + school + term, lowercase, e.g. `cogeng_wilm_f27`.
2. Open `create-course.sql`, change `course_key` on the line marked `>>>` and in the check at the bottom.
3. In the Supabase dashboard open **SQL Editor**, paste the whole script, and **Run**. You need to be an admin of the Supabase project.
4. The first result grid shows two passwords. Copy each into your password manager straight away; they are not shown again. (Lost one? `alter role <name> password '<new>'` as an admin, then update Vercel.)
5. Read the checks grid: the RLS and "outside the course" rows must be `0`, the buckets `(private)`.
6. Build the two connection strings (see `docs/SECRETS.md`, "Database") and store them as described there.
7. Run the app's migrations with the owner connection string. Every migration must `enable` and `force` row-level security on each new table; run step 5's checks again afterwards.

The script is safe to re-run: it creates only what is missing and never changes a password.

## Database migrations

Table changes live in `migrations/`, numbered and applied in order. Each file runs as the owner role, records itself in the schema's `_migrations` table, and refuses to run twice. Apply a new file either way:

- **Supabase SQL Editor:** paste the whole file and **Run** (as a project admin). The file switches to the owner role itself.
- **From a computer that can reach the database:** `DATABASE_MIGRATION_URL=… npm run db:migrate` applies every file not yet applied.

Afterwards, re-run the checks at the end of `create-course.sql`. For another offering, replace `cogeng_wilm_s27` in each migration file. `lib/db/schema.ts` mirrors these files for the app; keep the two in step.

| File | Milestone | Creates |
|---|---|---|
| `0001_accounts_and_cohorts.sql` | 2 | users, sign-in sessions and links, cohorts (classes) with join codes, enrollments, an audit log of account and instructor actions; row-level security on every table |

## Limits worth knowing

- **Storage keys are project-wide.** Supabase's S3 access keys can read every bucket in the whole Supabase project, not just this course's. The app only ever names its own buckets, but the key itself is powerful: keep it server-side and rotate it if it might have leaked.
- **Recording size.** A one-hour class recording is often 300 MB–1 GB. Supabase's free plan caps files at 50 MB; on Pro, raise the global file size limit under **Storage → Settings** and upload with resumable (TUS or S3 multipart) uploads.
- **Do not expose the course schema in the Data API.** The app talks to Postgres directly through the app role. Leave the schema out of **Settings → API → Exposed schemas**, so Supabase's public `anon` key can never reach it.
- **Supabase Auth is not used.** Its user table is shared by every project in the Supabase project; course accounts live in the course schema instead (see `docs/PRODUCT_SPEC.md` §12.4).

## Removing a course offering

Not scripted on purpose. When an offering's data is no longer needed: export what must be kept, empty and delete its two buckets in the dashboard, then as an admin `drop schema <course_key> cascade; drop role <course_key>_app; drop role <course_key>_owner;`.
