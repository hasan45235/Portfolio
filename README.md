# Muhammad Hasan: Portfolio

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## 1. Run it on your computer

1. Install Node.js 18.18 or newer from https://nodejs.org
2. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

3. Open http://localhost:3000

## 2. Make it yours (all in `data/site.ts`)

You never need to touch the design files to change content. Open `data/site.ts` and replace:

- `email`, `github`, `linkedin` with your real links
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

## 6. Later upgrades

- A working contact form with Resend, or a message inbox using PostgreSQL and Prisma
- A project case study page for each project
- Project screenshots with `next/image`
