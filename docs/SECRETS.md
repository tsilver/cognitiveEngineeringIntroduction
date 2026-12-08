# Secrets and keys

What each key is, where to get it, how to limit it, and where it goes. **This file lists names, never values.** Values live in two places only: your password manager and Vercel (**Project → Settings → Environment Variables**). Never paste a value into chat, an issue, a commit, a slide or a Google Doc.

Course key for Spring 2027: `cogeng_wilm_s27` (see `infra/supabase/README.md`). For a new offering, repeat this page with the new key.

## Quick reference

| Variable | Secret? | Used by | Vercel environments |
|---|---|---|---|
| `DATABASE_URL` | yes | deployed app | Production, Preview |
| `DATABASE_MIGRATION_URL` | yes | migrations (your computer or CI) | **not in Vercel** |
| `S3_ENDPOINT` | no | app (file storage) | all |
| `S3_REGION` | no | app | all |
| `S3_ACCESS_KEY_ID` | half of a pair; treat as private | app | Production, Preview |
| `S3_SECRET_ACCESS_KEY` | yes | app | Production, Preview |
| `S3_BUCKET_RECORDINGS`, `S3_BUCKET_FILES` | no | app | all |
| `ANTHROPIC_API_KEY` | yes | app (evaluation, Socratic tutor) | Production, Preview |
| `RESEND_API_KEY` | yes | app (sign-in emails) | Production, Preview |
| `EMAIL_FROM` | no | app | all |
| `AUTH_SECRET` | yes | app (signs sessions) | Production, Preview (different values) |
| `GITHUB_TOKEN` | yes | app (feedback → issues) | Production only |
| `GITHUB_REPO` | no | app | all |
| `INSTRUCTOR_EMAILS` | no (but keep private) | app: which sign-in emails get the instructor role, comma-separated | Production, Preview |
| `CLASS_JOIN_CODE` | yes | app: code new students enter on first sign-in | Production, Preview |
| `SITE_URL` | no | app: origin used in sign-in links, e.g. `https://cogengwilmingtonspr2027.aixponential.org` | Production |

Mark every "yes" as **Sensitive** in Vercel so it cannot be read back after saving. Use separate values for Preview wherever the service allows, so a preview deployment can't damage production data.

---

## 1. Database: connection string for the restricted login (`DATABASE_URL`)

**What it is.** The address, user name and password the deployed app uses to reach Postgres. It logs in as `cogeng_wilm_s27_app`, a role that can read and write rows in the course schema only and cannot bypass row-level security. It cannot see other projects in the shared Supabase project.

**How to get it.**
1. Run `infra/supabase/create-course.sql` (see its README). Copy the password shown for `cogeng_wilm_s27_app`.
2. In the Supabase dashboard, click **Connect** (top of the project page) and copy the **Transaction pooler** string (port `6543`). It looks like
   `postgresql://postgres.ptitqfdfgxcyindopcuc:[YOUR-PASSWORD]@aws-…pooler.supabase.com:6543/postgres`
3. Replace the user `postgres` with `cogeng_wilm_s27_app` (keep the `.ptitqfdfgxcyindopcuc` after it) and `[YOUR-PASSWORD]` with the app password:
   `postgresql://cogeng_wilm_s27_app.ptitqfdfgxcyindopcuc:<app password>@aws-…pooler.supabase.com:6543/postgres`

**Limits.** Already limited by the role: no access outside the schema, 15-second statement timeout, 40 connections.

**Where it goes.** Vercel, Production and Preview. Transaction pooling suits serverless functions; the app turns off prepared statements for it.

**Rotate.** As an admin in the SQL Editor: `alter role cogeng_wilm_s27_app password '<new>';`, then update Vercel and redeploy.

### 1b. Migration connection string (`DATABASE_MIGRATION_URL`)

Same steps with the `cogeng_wilm_s27_owner` password and the **Session pooler** string (port `5432`). This login can change table structure, so it is used only when running migrations from your computer or a CI job, **never** stored in Vercel.

## 2. File storage: Supabase S3 keys (`S3_*`)

**What it is.** Credentials for Supabase Storage's S3-compatible interface, used to upload recordings and hand students short-lived signed links.

**Values (not secret).** `S3_ENDPOINT` = `https://ptitqfdfgxcyindopcuc.storage.supabase.co/storage/v1/s3`, `S3_REGION` = `us-east-1`, buckets `cogeng-wilm-s27-recordings` and `cogeng-wilm-s27-files`.

**How to get it.** Supabase dashboard → **Storage → Settings → S3 Connection → New access key**. Name it `cogeng-wilm-s27-app`. The secret is shown once.

**Limits, important.** Supabase S3 keys are **project-wide**: one key can read and write every bucket in the shared Supabase project, not just the course's. Keep it server-side only, never in browser code, and give it to no other tool. If another project's owner manages the Supabase project, tell them this key exists.

**Where it goes.** Vercel, Production and Preview. Your password manager for the secret.

**Rotate.** Create a new key, update Vercel, redeploy, then delete the old key in the same settings page. Rotate at once if it may have leaked.

## 3. Anthropic API key (`ANTHROPIC_API_KEY`)

**What it is.** Lets the app call Claude for practice evaluations and the Socratic tutor. Every call is billed to your Anthropic account.

**How to get it.**
1. Sign in at console.anthropic.com (an organization with billing set up).
2. **Settings → Workspaces → Create workspace** named `cogeng-wilm-s27`. A workspace keeps this course's usage, limits and keys separate.
3. In that workspace set a **monthly spend limit** (for 12 students, start low and raise it if needed) and an email alert.
4. **API keys → Create key** in that workspace, named `vercel-production`. Make a second key `vercel-preview` for preview deployments. Each is shown once.

**Limits.** The workspace spend limit caps cost. The key is only ever used on the server; students never see it.

**Where it goes.** Vercel (Production gets `vercel-production`, Preview gets `vercel-preview`).

**Rotate.** Create a new key, update Vercel, redeploy, disable and delete the old key. Revoke immediately if exposed.

## 4. Email-sending key (`RESEND_API_KEY`, `EMAIL_FROM`)

**What it is.** Sends the one-time sign-in links (magic links) to students' email addresses.

**How to get it.**
1. Create an account at resend.com.
2. **Domains → Add domain**. Use a domain you control (for example a subdomain like `course.example.edu` or a personal domain); Resend shows DNS records (SPF, DKIM) to add at your DNS provider. Wait until it shows **Verified**. College addresses usually need IT's help with DNS; a personal domain is quicker.
3. **API Keys → Create API key**: permission **Sending access**, domain: only the verified domain. Shown once.
4. `EMAIL_FROM` = a sender on that domain, e.g. `Cognitive Engineering <signin@course.example.edu>`.

**Limits.** "Sending access" for one domain cannot read your contacts or send from other domains.

**Where it goes.** Vercel, Production and Preview.

**Rotate.** Create a new key, update Vercel, redeploy, delete the old one.

### 4b. Session signing secret (`AUTH_SECRET`)

Not from a service: a random string that signs students' sign-in sessions. Generate one per environment with `openssl rand -base64 32` (or a password manager's 32+ character generator). Changing it signs everyone out.

### 4c. Instructor emails and class code (`INSTRUCTOR_EMAILS`, `CLASS_JOIN_CODE`)

Not from a service. `INSTRUCTOR_EMAILS` lists the addresses that sign in as the instructor (see answers live, read and promote all notes, export notes). `CLASS_JOIN_CODE` is a short code you give students on day one; a student needs it only on their first sign-in, together with their name. Change the code any time to stop new sign-ups; existing students keep working. Without `CLASS_JOIN_CODE`, no new student can join.

## 5. GitHub token for the Project (`GITHUB_TOKEN`, `GITHUB_REPO`)

**What it is.** Lets the app open an issue in `tsilver/cognitiveEngineeringIntroduction` when you accept student feedback, and read whether the issue has been closed.

**Recommended setup (least access).**
1. In the GitHub Project (`github.com/users/tsilver/projects/1`): **⋯ → Workflows → Auto-add to project**, choose the repository, filter `is:issue label:feedback`, and turn it on. GitHub then puts every feedback issue on the board itself, so the token needs no Project permission.
2. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**:
   - Name `cogeng-wilm-s27-feedback`; expiration up to the end of term (e.g. 2027-06-30).
   - Repository access: **Only select repositories** → `cognitiveEngineeringIntroduction`.
   - Repository permissions: **Issues: Read and write**. (Metadata: Read-only is added automatically.) Nothing else.
3. `GITHUB_REPO` = `tsilver/cognitiveEngineeringIntroduction`.

**Limits.** The token can only work with issues in this one repository, and it expires.

**Where it goes.** Vercel, Production only, so previews don't open real issues.

**Rotate.** Regenerate before it expires (GitHub emails a reminder), update Vercel, redeploy.

---

## If a secret leaks

1. Revoke or rotate it at the source right away (steps above).
2. Update Vercel and redeploy.
3. Check the service's logs or usage for activity you don't recognize (Anthropic usage, Supabase logs, Resend logs, GitHub security log).
4. Note what happened and the date in your private secrets record.
