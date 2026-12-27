# Shreya Gupta | Portfolio

A personal portfolio featuring software engineering projects, data analysis, open-source contributions and milestones. The homepage and project index share typed local data.

Built with React 19, TypeScript, Vite, Tailwind CSS, React Router and Lucide.

## Local development

Use Node.js 22.12+ or 24 with npm.

```sh
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000/) or [the project index](http://localhost:3000/projects). No environment variables are required.

## Production build

```sh
npm run lint
npm run build
npm run preview
```

The lint script checks TypeScript. Vite writes the static site to `dist/`. Vercel serves `/projects` through the React entry point.

The bundled typefaces are distributed under the SIL Open Font License. License files are in `public/fonts/`.
