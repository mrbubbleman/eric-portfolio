export const profile = {
  name: 'Eric Lee',
  email: 'elee01919@gmail.com',
  intro: 'A software developer who builds backend services, data pipelines and automation that replace manual work.',
} as const

export const resumeUrl = '/Eric_Resume.pdf'
export const siteRepo = 'https://github.com/mrbubbleman/eric-portfolio'

export const socials = [
  { label: 'GitHub', href: 'https://github.com/mrbubbleman' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eric-lee-el9/' },
  { label: 'Email', href: `mailto:${profile.email}` },
] as const
