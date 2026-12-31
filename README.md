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
| `profile.ts` | Name, headline, intro, contact links, About text, and the layers she explains at her desk |
| `skills.ts` | Skill groups. `learning: true` gives a skill the dashed outline |
| `experience.ts` | Roles in the timeline |
| `projects.ts` | All project cards, their details and the filter names. The first 6 ride on the opening shelf |
| `highlights.ts` | Downloads (one small phone for every 10,000) and key facts |
| `stories.ts` | The three 3D steps shown in each project's details |
| `education.ts` | Degrees and certificates |

- **GitHub or demo links:** add `github: "https://..."` or `demo: "https://..."` to a project's `links`. The button appears by itself.
- **Resume:** replace `public/Shaili-Saini-Resume.pdf` and keep the file name.
- **Colours and fonts:** the tokens at the top of `app/globals.css`.
- **Project pictures:** `public/projects/`, 1280 x 800 `.webp`. Apps on Google Play use screens from their own store listing, with the store icon in `icons/`. The rest are illustrations made for this site. The details view uses small 3D objects from `public/things/`, chosen in `data/stories.ts`. To use your own, replace the file and keep its name.
- **Featured projects:** the `shelf` list at the end of `data/projects.ts` sets which projects open the page, and their order.
- **Desk artwork:** `public/desk/`. Made for this site. Each object is a transparent `.webp` with a separate shadow picture.
- **Technology logos:** `public/logos/`, matched to names in `data/logos.ts`. They come from the Devicon and Simple Icons libraries and belong to their owners.

## Before going live

Copy `.env.example` to `.env.local`, or set the same variables on your host:

- `NEXT_PUBLIC_SITE_URL`: your domain, for SEO tags, the sitemap and social previews.
- `NEXT_PUBLIC_CONTACT_ENDPOINT`: optional, or set `contactEndpoint` in `data/profile.ts`. With the link of `google/contact-form.gs` (set-up steps are at the top of that file), messages arrive in Gmail. Without one, the form opens the visitor's email app with the message filled in.

## Deploy

**Vercel:** push to GitHub, import the repository, add the variables above, deploy.
**Any other host:** upload the contents of `/out`.
