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
    slug: 'avianlog',
    title: 'AvianLog',
    status: 'Live',
    shortDescription:
      'A mobile-friendly personal birdwatching e-album for logging confirmed sightings with photos, dates, locations, rarity filtering, AI-assisted ID notes, and live IUCN conservation status lookups.',
    overview:
      'Built and published via Google AI Studio, AvianLog uses browser IndexedDB (with localStorage fallback and JSON photo backups) alongside a Node.js/Express backend powered by the @google/genai SDK and live Wikipedia Taxobox API lookups. It also supports 6-digit PIN two-device sync.',
    liveUrl: 'https://avianlog.ai.studio',
    logoUrl: '/avianlog-logo.jpg',
    tags: ['AI App', 'Full Stack', 'IndexedDB'],
    stack: [
      'React 19',
      'TypeScript',
      'Vite 8',
      'Tailwind CSS v4',
      'Node.js',
      'Express',
      '@google/genai',
      'IndexedDB',
    ],
    highlights: [
      'Server-side bird identification and photo action descriptions via @google/genai SDK',
      'Live Wikipedia Taxobox API lookups for IUCN Red List conservation status',
      'Offline-first IndexedDB storage with JSON backup import/export and embedded photos',
      '6-digit PIN two-device sync via temporary server-side rooms with auto-restore',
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
    logoUrl: '/aspira-logo.png',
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
