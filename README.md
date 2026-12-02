# stuurmanpt.nl

Website for Stuurman PT, personal training by Jaap Stuurman in Amsterdam West.

- Stack: React 19, TypeScript, Vite, Tailwind CSS 3. Static site, no backend.
- Brand rules: `CLAUDE.md` and `context/` (read before changing anything).
- **All copy, prices and contact details live in `src/content.ts`.** Placeholders are marked `PLACEHOLDER`.
- Photos: `public/img/` (temporary crops from the brand boards until the photo shoot).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Deploys to Vercel on every push to `main`.
