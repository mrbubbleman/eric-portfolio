import { jobs } from '../data/jobs'
import { siteRepo } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups, type Skill, type Tech } from '../data/skills'

export interface Evidence {
  href: string
  title: string
  detail: string
}

const sources: readonly (Evidence & { uses: readonly Tech[] })[] = [
  ...jobs.map(({ id, role, company, start, end, uses }) => ({
    href: `/about#${id}`,
    title: `${role}, ${company}`,
    detail: `${start} to ${end}`,
    uses,
  })),
  ...projects.map(({ id, title, uses }) => ({ href: `/work/${id}`, title, detail: 'Project', uses })),
  { href: siteRepo, title: 'This website', detail: 'Project', uses: ['TypeScript', 'React', 'Tailwind CSS'] },
]

const bySkill = new Map<Tech, Evidence[]>()
for (const { uses, ...evidence } of sources) {
  for (const tech of uses) bySkill.set(tech, [...(bySkill.get(tech) ?? []), evidence])
}

/** The jobs and projects on this page that used a skill, jobs first. */
export function evidenceFor(skill: Skill): readonly Evidence[] {
  return bySkill.get(skill) ?? []
}

const allSkills: ReadonlySet<string> = new Set(skillGroups.flatMap((group) => group.skills))

/** Narrows untrusted text, such as a URL parameter, to a skill that has evidence. */
export function parseSkill(value: string | null): Skill | null {
  if (value === null || !allSkills.has(value)) return null
  const skill = value as Skill
  return evidenceFor(skill).length > 0 ? skill : null
}
