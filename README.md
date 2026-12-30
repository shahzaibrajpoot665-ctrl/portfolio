# Shahzaib Ali · The Build Lab

App Router portfolio with six project case studies and a printable public résumé. The app uses TypeScript, Tailwind CSS, Geist, Lucide, GSAP and ScrollTrigger. It needs no accounts, API keys or database.

## Local development

Use Node.js 24 and npm. From this directory run

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). The search dialog opens with Ctrl+K or Command+K. Use arrow keys and Enter to select a destination, or Escape to dismiss it.

## Check the production build

```sh
npm run lint
npm run build
npx --no-install tsc --noEmit
npm start
```

Stop the development server first if it uses the same port. Check the homepage, /projects/language, /resume, /sitemap.xml and /robots.txt. Test the project filters, both preview modes, next project navigation and print preview. The clipboard API requires HTTPS or localhost.

## Publish on Vercel

1. Push this directory to your Git provider and import the repository into Vercel. Choose the directory containing package.json as the project root.
2. Use the Next.js preset, Node.js 24 and the default build and output settings.
3. Set SITE_URL to your public HTTPS origin when using a custom domain. Without it, the build uses VERCEL_PROJECT_PRODUCTION_URL, then VERCEL_URL, then localhost for local work. Set SITE_URL before building on other hosts.
4. Deploy and confirm that canonical links, the social image at /share.png, and sitemap entries point to the public domain. Rebuild after changing the domain.

## Content and assets

- Edit the profile, education, experience, skills and projects in `app/data.ts`. Only include verified details. The optional live and source fields appear on project pages when supplied.
- `app/ui/mockup.tsx` contains the illustrated interface concepts. `app/ui/gallery.tsx` controls filtering, captions and diagram views. If you replace a concept with approved screenshots, update its caption, description and case study together.
- `app/portrait.png` is the supplied portrait. The SVG mask in `app/ui/portrait.tsx` is specific to its background and proportions. The sharing card is a separate static image at `public/share.png`.
- `app/resume/page.tsx` renders only public information. Print or save as PDF from the browser. Keep original CV files outside this repository.
- Contact uses a mailto link and a copy action. It opens the visitor’s configured mail client. The site does not send, log or store messages.
- Edit the design tokens and responsive styles in `app/globals.css` and the case study and print styles in `app/projects.css`.
