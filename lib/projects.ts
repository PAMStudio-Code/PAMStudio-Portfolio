export interface ProjectItem {
  slug: string
  title: string
  shortDescription: string
  overview: string
  liveUrl: string
  logoUrl: string
  tags: string[]
  stack: string[]
  highlights: string[]
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'stracked',
    title: 'Stracked Class 10',
    shortDescription:
      'An intelligent study companion for CBSE Class 10 students. Features AI-driven syllabus tracking, automated study planning, and instant doubt resolution to streamline board exam preparation.',
    overview:
      'Stracked Class 10 is a dedicated academic planner built for the 2026–2027 CBSE Class 10 curriculum. It combines NCERT chapter-level progress tracking, Pomodoro focus sessions, and board-aligned practice quizzes in a distraction-free interface.',
    liveUrl: 'https://stracked.vercel.app/',
    logoUrl: 'https://strack.ai.studio/favicon.svg',
    tags: ['AI App', 'Education'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Complete CBSE Class 10 NCERT syllabus progress tracker across core subjects',
      'Built-in Pomodoro focus timer for structured 25-minute study blocks',
      'Board-style practice quizzes and exam readiness tracking',
      'Fast, responsive dark-mode interface deployed on Vercel',
    ],
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
