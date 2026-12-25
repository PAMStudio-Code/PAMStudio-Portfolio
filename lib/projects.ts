export type ProjectStatus = 'Live' | 'In Progress'

export interface ProjectItem {
  slug: string
  title: string
  status: ProjectStatus
  shortDescription: string
  overview: string
  liveUrl?: string
  repoUrl?: string
  logoUrl?: string
  tags: string[]
  stack: string[]
  highlights?: string[]
  milestones?: string[]
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'stracked',
    title: 'Stracked Class 10',
    status: 'Live',
    shortDescription:
      'An intelligent study companion for CBSE Class 10 students. Features AI-driven syllabus tracking, automated study planning, and instant doubt resolution to streamline board exam preparation.',
    overview:
      'Stracked Class 10 is a dedicated academic planner built for the 2026–2027 CBSE Class 10 curriculum. It combines NCERT chapter-level progress tracking, Pomodoro focus sessions, and board-aligned practice quizzes in a distraction-free interface.',
    liveUrl: 'https://strackcbse.vercel.app/',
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
  {
    slug: 'aspira',
    title: 'ASPIRA',
    status: 'In Progress',
    shortDescription:
      'Browser-based voice-to-text AI Chrome Extension (Manifest V3) running quantized Whisper inference inside a Web Worker with post-processing for brand casing and spoken punctuation.',
    overview:
      'Browser-based voice-to-text AI Chrome Extension (Manifest V3) running quantized Whisper inference inside a Web Worker with post-processing for brand casing and spoken punctuation.',
    repoUrl: 'https://github.com/PAMStudio-Code/Aspira--Voice-to-Text-AI',
    tags: ['Chrome Extension (MV3)', 'Local AI', 'Voice-to-Text'],
    stack: [
      'Chrome Extension (MV3)',
      'Web Workers',
      '@huggingface/transformers',
      'ONNX WASM',
      'TypeScript',
      'React',
    ],
    milestones: [
      'Implemented src/utils/properNouns.ts and src/utils/punctuation.ts post-processing utilities',
      'Wired formatProperNouns and formatPunctuation into src/workers/whisper.worker.ts inside the TRANSCRIBE handler',
      'Pending verification: dist/ort/ WASM asset packaging in MV3 builds and full end-to-end audio recording tests',
    ],
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
