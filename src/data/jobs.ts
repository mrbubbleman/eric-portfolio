import type { Tech } from './skills'

type Rgb = readonly [number, number, number]
/** The two colours that drift across a bar in the Experience section. */
export type Gradient = readonly [Rgb, Rgb]

export interface Job {
  id: string
  role: string
  company: string
  place: string
  start: string
  end: string
  /** Word for word from the resume. */
  points: readonly string[]
  uses: readonly Tech[]
  colors: Gradient
}

export const jobs: readonly Job[] = [
  {
    id: 'city-developer',
    role: 'Developer',
    company: 'City of Calgary',
    place: 'Calgary, Alberta',
    start: 'February 2026',
    end: 'present',
    points: [
      'Eliminated manual entry for ~12,000 PDF/JPG forms in 2 months by building a document-parsing service with Python, Azure Logic Apps, and Copilot Studio that feeds an SMS alerting pipeline',
      'Cleared a 3+ month agreement reporting backlog in 2 days by integrating REST APIs with Python and Power Automate to populate spreadsheets, generate templated Google Docs, and retrieve PDFs',
      'Cut drafting time for Process Design Documents (PDDs) and Solution Design Documents (SDDs) from ~1.5 hours to 1 minute each by developing an automated workflow of multiple Copilot agents and AI models',
      'Delivered communications to 2,000+ internal users, saving ~150 hours, by deploying an email workflow with Python, the Outlook API, and Power Automate, using CI/CD and code reviews in Agile sprints',
    ],
    uses: ['Python', 'Azure Logic Apps', 'Copilot Studio', 'Power Automate'],
    colors: [[0.95, 0.22, 0.1], [0.78, 0.8, 0.8]],
  },
  {
    id: 'city-student',
    role: 'Software Developer Student',
    company: 'City of Calgary',
    place: 'Calgary, Alberta',
    start: 'May 2025',
    end: 'August 2025',
    points: [
      'Replaced 20 hours/week of manual data collection for Water Services by building a daily ETL pipeline with Python, Azure Logic Apps, and SQL Server to ingest water-temperature sensor readings',
      'Saved 35 hours/week of manual reporting (a full-time work week) across internal units by developing and optimizing SQL Server stored procedures and automated query workflows with 100% test coverage',
      'Validated ~40 sensor readings/day by adding checks for missing values, impossible temperatures, and bad timestamps',
    ],
    uses: ['Python', 'SQL', 'SQL Server', 'Azure Logic Apps'],
    colors: [[0.55, 0.2, 0.7], [0.3, 0.12, 0.4]],
  },
  {
    id: 'dell',
    role: 'Data Scientist',
    company: 'Dell Technologies',
    place: 'Toronto, Ontario',
    start: 'April 2024',
    end: 'May 2025',
    points: [
      'Served NBA data, such as player statistics, by building 30+ unit-tested API endpoints with FastAPI, Python, and SQL',
      'Automated scheduled and on-demand NBA API data collection across 15+ ETL pipelines by using Python, Pandas, and Docker to extract, transform, and store version-controlled CSV datasets in GitHub',
      'Achieved ~91% accuracy classifying NBA players into 5 positions on held-out test data by prototyping and comparing 20 machine learning models, including XGBoost and TensorFlow neural networks',
    ],
    uses: ['Python', 'FastAPI', 'SQL', 'Pandas', 'Docker', 'GitHub', 'TensorFlow', 'XGBoost'],
    colors: [[0.08, 0.55, 0.52], [0.1, 0.3, 0.34]],
  },
  {
    id: 'cybera',
    role: 'Data Scientist Intern',
    company: 'Cybera',
    place: 'Calgary, Alberta',
    start: 'May 2023',
    end: 'April 2024',
    points: [
      'Collected 200 parliamentary debate and voting records by integrating the OpenParliament REST API with custom Beautiful Soup web scrapers in Python',
      'Identified party voting patterns and topics across 150+ debates by building NLP pipelines with Python, spaCy, and Pandas',
    ],
    uses: ['Python', 'Beautiful Soup', 'spaCy', 'Pandas'],
    colors: [[0.2, 0.62, 0.32], [0.62, 0.72, 0.3]],
  },
]

export const education: Readonly<Record<'school' | 'degree' | 'place' | 'year', string>> & { colors: Gradient } = {
  school: 'University of Alberta',
  degree: 'Bachelor of Science in Computer Science',
  place: 'Edmonton, Alberta',
  year: '2025',
  colors: [[0.1, 0.42, 0.24], [0.9, 0.68, 0.12]],
}
