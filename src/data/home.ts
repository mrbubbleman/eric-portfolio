/** A few words per job for the stacked bars. The full bullet points are on the About page. */
export const jobStories: Readonly<Record<string, { lead: string; wins: readonly (readonly [string, string])[]; colors: readonly [Rgb, Rgb] }>> = {
  'city-developer': {
    lead: 'I replace manual work across the City with services that read forms, pull reports and draft documents.',
    wins: [
      ['Forms that read themselves', 'About 12,000 PDF and JPG forms no longer need manual entry'],
      ['A backlog gone in two days', 'More than 3 months of agreement reporting, cleared with REST APIs'],
      ['Documents drafted in a minute', 'Each process or design document used to take about 1.5 hours'],
    ],
    colors: [[0.95, 0.22, 0.1], [0.78, 0.8, 0.8]],
  },
  'city-student': {
    lead: 'I gave Water Services a daily pipeline for sensor readings, and other teams their reporting week back.',
    wins: [
      ['20 hours a week of data collection', 'Replaced with a daily pipeline into SQL Server'],
      ['35 hours a week of reporting', 'Replaced with stored procedures and 100% test coverage'],
      ['Bad readings caught early', 'Checks for missing values, impossible temperatures and wrong timestamps'],
    ],
    colors: [[0.55, 0.2, 0.7], [0.3, 0.12, 0.4]],
  },
  dell: {
    lead: 'I collected NBA data on a schedule, served it through an API, and trained models on it.',
    wins: [
      ['30+ API endpoints', 'Player statistics served with FastAPI, each one unit tested'],
      ['15+ data pipelines', 'Scheduled and on-demand collection with Python, Pandas and Docker'],
      ['About 91% accuracy', 'Classifying players into 5 positions, after comparing 20 models'],
    ],
    colors: [[0.08, 0.55, 0.52], [0.1, 0.3, 0.34]],
  },
  cybera: {
    lead: 'I turned parliamentary debates into data, then looked for patterns in how parties vote.',
    wins: [
      ['200 debate and voting records', 'Collected from the OpenParliament API and custom scrapers'],
      ['150+ debates analysed', 'Topics and voting patterns found with spaCy and Pandas'],
    ],
    colors: [[0.2, 0.62, 0.32], [0.62, 0.72, 0.3]],
  },
}
type Rgb = readonly [number, number, number]
