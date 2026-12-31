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
| Home page copy: skyline tags, the pinned sequence, job summaries | `src/data/home.ts` |
| Code printed in the console panel | `src/data/console.ts` |
| Resume | replace `public/Eric_Resume.pdf` (also served at `/resume`) |

The Skills section on the About page works out where each skill was used from the `uses` lists on jobs
and projects. Those lists are type checked, so a misspelled technology fails the build.

The 311 chart shows saved counts first, then replaces them with a live query to
[Open Calgary](https://data.calgary.ca/d/iahh-g8bj). If the query fails, the saved counts stay.

## Design

The layout and motion are modelled on [ethiack.com](https://ethiack.com/). The code, shaders, artwork and copy here are
original, and the fonts are open source (Host Grotesk, JetBrains Mono, Departure Mono).

Home page sections live in `src/sections`. The WebGL effects are in `src/gl`: `Shader.tsx` runs one fragment shader per
canvas, only while it is on screen, and lowers its resolution on slow devices. `skyline.ts` draws the Calgary skyline.

## The game

The footer runs [Forkpoint](https://github.com/mrbubbleman/forkpoint) compiled to WebAssembly.
`src/assets/forkpoint.wasm` is a copy of `web/forkpoint.wasm` from that repo. If the engine's `World`
struct changes, update the offsets in `src/engine/forkpoint.ts` to match.
