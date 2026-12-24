# Abhishek Ranjan: portfolio

**[Visit the live site](https://portfolio-theta-six-31.vercel.app)**

![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
[![Licence: MIT](https://img.shields.io/badge/Licence-MIT-22D3EE)](LICENSE)

![Home page of the portfolio](docs/preview.png)

The portfolio of Abhishek Ranjan, software engineer and AI systems builder. It has two sides:

- **Professional** (`/`): projects, skills, experience, certificates and contact.
- **Personal** (`/personal`): travel, volunteering, training, campus life and cooking, in photos and short clips.

## What's inside

- **Animated projects:** each main project has its own looping illustration and an architecture diagram that plays step by step.
- **Live numbers:** GitHub activity and coding practice [refresh by themselves](#what-syncs-by-itself).
- **Try to break the judge:** a small demo of how CodeJudge returns its verdicts.
- **Command palette:** press Ctrl+K (Cmd+K on a Mac) to jump anywhere, or open the terminal.
- **Ask:** an assistant that answers common recruiter questions without sending them anywhere, unless you connect your own LLM.
- **For everyone:** works on phones and by keyboard, respects reduced-motion settings and has a pause button for animations.

Built with Next.js 15, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Before publishing a change, run `npm run lint` and `npm run build`.

## Change the content

| To change | Edit |
|---|---|
| Projects, skills, experience, links, certificates | `src/data/portfolio.ts` |
| Photos, captions, personal chapters | `src/data/personal.ts` |
| Colours for both sides | `src/app/globals.css` (top of the file) |
| Assistant answers | `src/lib/assistant.ts` |

- **Add a photo:** save it in `src/assets/photos`, import it in `personal.ts` and add a line to a chapter. Remove location data from phone photos first.
- **Add a video:** save a short MP4 in `public/video`, then give the photo line a `video` path. The photo is its cover.
- **Add a certificate image:** save it as `public/certificates/<name>.webp` and set `image: "<name>"`.

`Photos/`, `INTERNSHIPS/`, `Certificate Courses/` and the resume PDF are ignored by Git on purpose. They hold enrolment numbers, a phone number and GPS data. The site uses cleaned copies.

## Settings

All optional. Copy `.env.example` to `.env.local`, or add them in Vercel.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Replaces the contact form key (`contactKey` in `src/data/portfolio.ts`). If you reuse this site, get your own free key at [web3forms.com](https://web3forms.com), or messages will go to Abhishek. |
| `NEXT_PUBLIC_SITE_URL` | Your custom domain, for SEO tags and the sitemap. |
| `GITHUB_TOKEN` | Raises the GitHub API limit. |
| `NEXT_PUBLIC_ASSISTANT_ENDPOINT` | Connects the assistant to your own LLM endpoint. |

## Put it online

1. Create an empty GitHub repository, then run this in the project folder:

   ```bash
   git init -b main
   git add .
   git status
   git commit -m "Portfolio site"
   git remote add origin https://github.com/theabhishekkk/portfolio.git
   git push -u origin main
   ```

   Check that `git status` lists none of the private folders before you commit.

2. Go to https://vercel.com/new, import the repository and select **Deploy**. Vercel detects Next.js, so no settings are needed.
3. For a custom domain, open the project's **Settings > Domains**, add the domain and create the DNS records Vercel shows. Then set `NEXT_PUBLIC_SITE_URL` to `https://your-domain` and redeploy.

Every later push to `main` updates the site.

## What syncs by itself

The site refreshes these about once an hour. If a source is down, it shows the saved copy with its date.

| Source | What it updates |
|---|---|
| Codolio | Problems solved, topics, active days, longest streak |
| GitHub | Repo, star and follower counts, languages, the contribution map, each project's last update and live link |
| New GitHub repos | Listed under **More on GitHub** when they have a description |

Everything else, such as project write-ups, experience and certificates, is in `src/data/portfolio.ts`. The resume button opens the Google Doc, so it always shows the latest version.

## Licence

The code is under the [MIT licence](LICENSE). The photos, videos, certificates and personal text are not. Please replace them with your own if you reuse the site.
