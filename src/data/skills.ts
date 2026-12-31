/** Skill groups, matching the software engineer resume. */
export const skillGroups = [
  {
    name: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C#', 'C++', 'SQL', 'HTML/CSS'],
  },
  {
    name: 'Frameworks',
    skills: [
      'React', 'Next.js', 'Vue.js', 'Node.js', 'Express', '.NET', 'Spring Boot',
      'Django', 'Django REST Framework', 'FastAPI', 'Flask',
    ],
  },
  { name: 'Databases', skills: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  {
    name: 'Cloud and DevOps',
    skills: ['Azure Logic Apps', 'AWS', 'Docker', 'GitHub Actions', 'Git', 'GitHub', 'Heroku'],
  },
  {
    name: 'Developer tools',
    skills: [
      'Jira', 'JUnit', 'Pytest', 'Postman', 'Swagger/OpenAPI', 'Celery',
      'Power Automate', 'Power Apps', 'Copilot Studio',
    ],
  },
  {
    name: 'Libraries',
    skills: [
      'Tailwind CSS', 'Pandas', 'NumPy', 'scikit-learn', 'TensorFlow', 'spaCy', 'OpenCV',
      'Beautiful Soup',
    ],
  },
] as const

export type Skill = (typeof skillGroups)[number]['skills'][number]

/** Used in a project or job, but not listed as a skill on the resume. */
type OtherTech =
  | 'AVX2 SIMD' | 'UDP sockets' | 'CMake' | 'WebAssembly' | 'raylib'
  | 'Supabase' | 'MapLibre' | 'Playwright'
  | 'Firebase' | 'Google Maps'
  | 'MediaPipe' | 'Streamlit' | 'XGBoost'

/** Every `uses` list is checked against this, so a misspelled technology fails the build. */
export type Tech = Skill | OtherTech
