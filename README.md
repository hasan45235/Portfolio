# Muhammad Hasan: Portfolio

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## 1. Run it on your computer

1. Install a supported Node.js LTS release (minimum 20.9.0) from https://nodejs.org
2. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

3. Open http://localhost:3000

## 2. Make it yours (all in `data/site.ts`)

You never need to touch the design files to change content. Open `data/site.ts` and replace:

- `url`, `email`, `github` and `location` with your details; add `linkedin` when you have the direct profile URL
- the `projects` list with your real projects (title, summary, stack, live link, repo link)
- `skills`, `learning` and `workflow` text if you want to reword anything

Save the file and the browser updates instantly.

## 3. Put it on GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
```

Create an empty repository on github.com (name it `portfolio`), then run the two commands GitHub shows you (`git remote add origin ...` and `git push -u origin main`).

## 4. Deploy for free on Vercel

1. Sign in at https://vercel.com with your GitHub account
2. Click Add New, then Project, and pick your `portfolio` repository
3. Click Deploy. You get a live link in about a minute.
4. Every `git push` after that redeploys automatically.

## 5. Connect GitHub and LinkedIn

GitHub
- Pin your 4 to 6 best repositories on your profile.
- Give each pinned repo a README with a screenshot, what it does, the stack and a live link.
- Add a profile README (a repo named exactly like your username) with a short intro and your portfolio link.

LinkedIn
- Add your portfolio URL under Contact info and in the Featured section.
- Use the same headline as your site, for example "Full Stack Developer | Next.js, MERN, PostgreSQL".
- Add your best projects under Projects, each linking to the live site.

Portfolio
- Replace the mock projects with real, deployed ones. Two solid full stack apps beat six tutorial clones.
- Add a custom domain later (for example `muhammadhasan.dev`) in Vercel's Domains settings.

## 6. Turn on the contact form (Resend)

The form works out of the box on your computer, but it needs an email service to actually deliver messages.

1. Create a free account at https://resend.com and create an API key.
2. Copy `.env.example` to a new file named `.env.local` and add your `RESEND_API_KEY`.
   - The recipient defaults to the public contact email in `data/site.ts` (`muhammadhsn72@gmail.com`).
   - `CONTACT_TO_EMAIL` can override that inbox. Resend's test sender can only deliver to the email address on your Resend account; use the same Gmail for both, or verify a sending domain in Resend.
3. Restart `npm run dev` and send yourself a test message.
4. On Vercel: open your project, then Settings, then Environment Variables, add `RESEND_API_KEY` (and `CONTACT_TO_EMAIL` only if overriding the default), then redeploy.

`.env.local` is ignored by git, so your key never goes to GitHub. Never paste it into a file that gets committed.

Until the keys are set, the form shows a friendly error and points visitors to your email address.

Spam protection built in: a hidden trap field, a minimum fill-in time, a limit of 3 messages per 10 minutes per visitor, and a same-site check.

To send from your own address (for example contact@yourdomain.com), verify a domain in Resend and set `CONTACT_FROM_EMAIL`.

## 7. Command menu

Press Ctrl+K (Cmd+K on Mac), or tap the search button in the navbar, to jump to any section, open a project, copy your email, or open GitHub and LinkedIn.

## 8. Later upgrades

- A working contact form with Resend, or a message inbox using PostgreSQL and Prisma
- A project case study page for each project
- Project screenshots with `next/image`
