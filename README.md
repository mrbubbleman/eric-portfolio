# Eric Lee's portfolio

[eric-portfolio-official.vercel.app](https://eric-portfolio-official.vercel.app/)

Built with React 19, TypeScript, React Router, Motion, Vite and Tailwind CSS 4.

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
| Resume | replace `public/Eric_Resume.pdf` (also served at `/resume`) |

The Skills section on the About page works out where each skill was used from the `uses` lists on jobs
and projects. Those lists are type checked, so a misspelled technology fails the build.

The 311 chart shows saved counts first, then replaces them with a live query to
[Open Calgary](https://data.calgary.ca/d/iahh-g8bj). If the query fails, the saved counts stay.

## The game

The footer runs [Forkpoint](https://github.com/mrbubbleman/forkpoint) compiled to WebAssembly.
`src/assets/forkpoint.wasm` is a copy of `web/forkpoint.wasm` from that repo. If the engine's `World`
struct changes, update the offsets in `src/engine/forkpoint.ts` to match.
