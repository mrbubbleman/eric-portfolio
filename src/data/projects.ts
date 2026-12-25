import type { Tech } from './skills'

export interface Project {
  id: string
  title: string
  type: string
  summary: string
  points: readonly string[]
  uses: readonly Tech[]
  repo: string
  /** An extra line under the summary in the sheet. */
  note?: string
  /** Shows the live 311 chart in the sheet. */
  chart?: true
}

/** In carousel order. The carousel opens on the middle project, with its neighbours showing on both sides. */
export const projects: readonly Project[] = [
  {
    id: 'qr-hunter',
    title: 'QR Code Hunter',
    type: 'Android game',
    summary: 'An Android game where every QR code you scan becomes a creature worth points.',
    points: [
      'Scans QR codes and tags where they were found with the Google Maps API',
      'Syncs players in real time through Firebase, with intent tests covering the app',
    ],
    uses: ['Java', 'Firebase', 'JUnit', 'Google Maps'],
    repo: 'https://github.com/CMPUT301W23T14/QRHunter-App',
  },
  {
    id: 'calgary-311',
    title: 'Calgary 311 pipeline',
    type: 'Data pipeline',
    summary:
      'An ETL pipeline that turns the City’s public 311 service requests into a star schema, to show which services are slowest to close and where the backlog is.',
    points: [
      'Downloads requests from the Open Calgary API page by page, retrying on errors, and keeps the raw files exactly as received',
      'Cleans them with PySpark on Databricks, keeps the newest version of each request, and quarantines invalid rows with a reason',
      'Runs 13 data quality checks before publishing one fact table and four dimensions; if any check fails, nothing is published',
    ],
    uses: ['Python', 'PySpark', 'Databricks', 'SQL', 'Pytest'],
    repo: 'https://github.com/mrbubbleman/calgary311pipeline',
    chart: true,
  },
  {
    id: 'forkpoint',
    title: 'Forkpoint',
    type: 'Multiplayer game engine',
    summary:
      'A multiplayer game engine built on one idea: if copying the whole game world is cheap, looking ahead, rewinding and hiding lag all get easier.',
    points: [
      'Kept 2-player matches in sync under simulated 300 ms round-trip latency and 25% packet loss by engineering rollback netcode over a custom UDP protocol with input prediction, state replay, and desync detection',
      'Simulated 256 match futures in 0.48 ms, 4.2x faster than scalar code, by vectorizing C++ physics and AI with AVX2 SIMD',
      'Verified 10,240 scalar and SIMD simulations as bit-identical by automating determinism regression tests with CTest',
    ],
    uses: ['C++', 'AVX2 SIMD', 'UDP sockets', 'CMake', 'WebAssembly', 'raylib'],
    repo: 'https://github.com/mrbubbleman/forkpoint',
    note: 'The game at the bottom of this site runs on this engine.',
  },
  {
    id: 'social-network',
    title: 'Decentralized social network',
    type: 'Web app',
    summary: 'A social network split across separate deployments that share posts, likes and follows with each other.',
    points: [
      'Connected distributed Heroku deployments through 30+ REST endpoints by building a Django REST Framework backend',
      'Secured data exchange between deployments by adding token authentication and an admin-managed allow-list',
    ],
    uses: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Celery', 'Redis', 'Heroku', 'Swagger/OpenAPI'],
    repo: 'https://github.com/mrbubbleman/facebookclone',
  },
  {
    id: 'gym-buddy',
    title: 'AI gym exercise app',
    type: 'Computer vision app',
    summary: 'A webcam app that counts your reps, but only the ones done with good form.',
    points: [
      'Tracked 6 exercises in real time by building a computer vision app with MediaPipe Pose, OpenCV, and Streamlit',
      'Filtered out partial movements by calculating joint angles with NumPy to count only reps with valid form',
    ],
    uses: ['Python', 'MediaPipe', 'OpenCV', 'NumPy', 'Streamlit'],
    repo: 'https://github.com/jtolentino1/MyGymBuddy',
  },
]
