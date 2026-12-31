import regularsFeed from '../assets/regulars-feed.webp'
import regularsMap from '../assets/regulars-map.webp'
import regularsRank from '../assets/regulars-rank.webp'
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
  /** Phone screenshots shown in the sheet, 390 x 844. */
  shots?: readonly { src: string; alt: string }[]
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
    id: 'regulars',
    title: 'Regulars',
    type: 'Web app',
    summary: 'A shared coffee map for friends. Log the coffees you drink, rank your cafés, and see where friends would go back to.',
    points: [
      'Ranks cafés by asking which of two you’d rather go back to; a binary search places a new café among 100 others in at most 7 questions',
      'Matches people by taste, then uses the closest matches to predict how you’d score a café you haven’t tried',
      'Keeps private accounts private in the database itself, with PostgreSQL row-level security rules covered by automated tests',
      'Tests the whole app in Chromium at phone and desktop sizes with Playwright, including accessibility checks',
    ],
    uses: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'SQL', 'Supabase', 'MapLibre', 'Playwright'],
    repo: 'https://github.com/mrbubbleman/regulars',
    note: 'It runs as a demo with sample data for now. Shared accounts are built but not live yet.',
    shots: [
      { src: regularsFeed, alt: 'The feed, with coffees from friends and their scores' },
      { src: regularsMap, alt: 'The map, with a cup for each café and a list below' },
      { src: regularsRank, alt: 'A question asking which of two cafés you would rather go back to' },
    ],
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
