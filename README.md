# Aashish Ravidas | Backend engineering portfolio

A single-page React and Vite site. Use the arrows in the opening scene or swipe horizontally to switch landscapes. Click the sky to scatter stardust. Use the sun or moon button in the header to change themes. Display settings also control motion and color preferences. The theme is saved on the device.

## Development

Run `npm ci` and `npm run dev`. Use `npm run lint` for source checks, `npm run build` for a production build, and `npm run preview` to inspect the build. The deployable files are in `dist/` and assume the site is served from the domain root.

## Deploy with Cloudflare Workers

1. In [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages), select **Create application** and connect GitHub. Grant access to `Aashish251/dev-portfolio` and select it.
2. Set the Worker name to `dev-portfolio`, the production branch to `main` and the root to the repository root. Use `npm run build` for the build command and `npx wrangler deploy` for the deploy command. The site requires no application secrets.
3. Select **Save and Deploy**. Open the assigned `workers.dev` URL and check the home page, theme switcher and résumé download. Future pushes to `main` trigger production deployments.

To test the deployment configuration locally without publishing, run `npm run build` followed by `npx wrangler deploy --dry-run`. The Worker serves only the files in `dist/`, as configured in [wrangler.jsonc](wrangler.jsonc).

## Navigation and motion

The project cards link to interactive request walkthroughs. In the About terminal, use `impact` to jump to the evidence behind three key results. Select a logo in the skills orbit to reveal related work. Internal links and desktop wheel scrolling use Lenis in `src/aurora/usePageMotion.js`. Touch and keyboard scrolling remain native. On phones, swipe the hero to switch landscapes and swipe the walkthrough details to step through a request. The mobile menu also links directly to Recognition. Low power mode uses native scrolling and limits continuous animation. Reduced motion also skips the section entrances.

## Updating the portfolio

- Edit the introduction, section order and contact links in `src/App.jsx`. Keep the metadata and no-script links in `index.html` consistent.
- Update jobs, skills, certifications and project details in `src/aurora/content.js`. The skills section links to work using project tags, related skills and technologies from each experience area.
- Update the diagrams, metrics and walkthrough steps in `src/aurora/architecture.js`. Match each system name to its project title.
- The print layout uses `src/aurora/Resume.jsx` and the print rules in `src/sections.css`. After a content change, print the site to an A4 PDF with browser headers and footers disabled. Check the page breaks and replace `public/Aashish_Ravidas_Resume.pdf` before building. The downloadable file is a snapshot.
- Review project numbers, employment dates and external links before publishing. The medical platform currently links to the GitHub profile because no repository URL was supplied.

## Assets

The three hero landscapes and the section illustrations are in `public/scenes/`. The HCLTech card uses the transparent `mes-integration.webp` in both themes. The daylight set is in `public/scenes/day/`, with compact versions in `public/scenes/day/mobile/`. Daylight styles are in `src/daylight.css`. Smaller WebP versions in `public/scenes/mobile/` use the same framing so that canvas and SVG effects stay aligned. Update these when replacing the originals. See [ARTWORK.md](ARTWORK.md) for the prompts. `src/aurora/skyMotion.js` draws the moving particles, lights and trails on a separate canvas. The charts are illustrations. Space Grotesk, Manrope and JetBrains Mono are served locally. Move a pointer over the name or the accent word of a section heading, or tap a letter to animate the word. Low power and reduced motion disable these effects. Icons come from Lucide and React Icons.
