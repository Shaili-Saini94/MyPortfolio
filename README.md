# Shaili Saini: portfolio

Personal portfolio showcasing Android, KMP, Backend & AI development expertise.

Next.js, TypeScript, Framer Motion and Lucide. Builds to a static site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished site to /out
npm run preview    # serves /out locally
```

## Change the content

All text lives in `data/`. No component needs editing.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, headline, intro, contact links, hero layers, About text |
| `skills.ts` | Skill groups. `learning: true` gives a skill the dashed outline |
| `experience.ts` | Roles in the timeline |
| `projects.ts` | All project cards, their details and the filter names |
| `highlights.ts` | Download circles (drawn to scale) and key facts |
| `education.ts` | Degrees and certificates |

- **GitHub or demo links:** add `github: "https://..."` or `demo: "https://..."` to a project's `links`. The button appears by itself.
- **Resume:** replace `public/Shaili-Saini-Resume.pdf` and keep the file name.
- **Colours and fonts:** the tokens at the top of `app/globals.css`.
- **Project pictures:** `public/projects/`, 1280 x 800 `.webp`. They are free photos from Unsplash (Unsplash License), with visible names blurred. To use your own, replace the file and keep its name.
- **Technology logos:** `public/logos/`, matched to names in `data/logos.ts`. They come from the Devicon and Simple Icons libraries and belong to their owners.

## Before going live

Copy `.env.example` to `.env.local`, or set the same variables on your host:

- `NEXT_PUBLIC_SITE_URL`: your domain, for SEO tags, the sitemap and social previews.
- `NEXT_PUBLIC_CONTACT_ENDPOINT`: optional. With a form service URL, the form sends messages directly. Without one, it opens the visitor's email app with the message filled in.

## Deploy

**Vercel:** push to GitHub, import the repository, add the variables above, deploy.
**Any other host:** upload the contents of `/out`.
