# Eric Lee's portfolio

[eric-portfolio-official.vercel.app](https://eric-portfolio-official.vercel.app/)

Built with React 19, TypeScript, React Router, Motion, WebGL, Vite and Tailwind CSS 4.

```bash
npm install
npm run dev      # local server
npm test         # unit and component tests
npm run lint
npm run build    # type check, then build to dist/
```

## Updating content

| To change | Edit |
| --- | --- |
| Jobs and education | `src/data/jobs.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Links | `src/data/profile.ts` |
| Home page job summaries | `src/data/home.ts` |
| Code printed in the console panel | `src/data/console.ts` |
| Resume | replace `public/Eric_Resume.pdf` (also served at `/resume`) |

The Skills section on the About page works out where each skill was used from the `uses` lists on jobs
and projects. Those lists are type checked, so a misspelled technology fails the build.

## Design

The layout and motion are modelled on [ethiack.com](https://ethiack.com/). The code, shaders, artwork and copy here are
original, and the fonts are open source (Host Grotesk, JetBrains Mono, Departure Mono).

Home page sections live in `src/sections`. The WebGL effects are in `src/gl`: `Shader.tsx` runs one fragment shader per
canvas, only while it is on screen, and lowers its resolution on slow devices. `skyline.ts` draws the Calgary skyline.

## The game

The word game above the footer is `src/components/WordGame.tsx`, with its rules in `src/lib/wordGame.ts`. It picks from
`src/data/answers.ts` and accepts any word in `src/assets/words.txt`, the five-letter words of the public domain ENABLE list.
