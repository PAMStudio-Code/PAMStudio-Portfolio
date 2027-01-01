import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Code2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { PROJECTS } from '@/lib/projects'

export function Projects() {
  const stracked = PROJECTS.find((p) => p.slug === 'stracked')!
  const avianlog = PROJECTS.find((p) => p.slug === 'avianlog')!
  const aspira = PROJECTS.find((p) => p.slug === 'aspira')!

  return (
    <section id="work" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Selected Work
          </p>
          <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
            My Recent Projects
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A collection of projects built using the power of Artificial Intelligence and modern
            web frameworks.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {/* Featured Live Project: Stracked Class 10 */}
          <Reveal className="group overflow-hidden rounded-2xl border border-border bg-[#11141a] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.35)]">
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-background">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.5]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, oklch(1 0 0 / 6%) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 6%) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none overflow-hidden font-mono text-[10px] leading-5 text-brand/25"
              >
                <span className="absolute left-3 top-2">AI Product Development Services</span>
                <span className="absolute right-4 top-4">Full Stack Web Apps</span>
                <span className="absolute left-6 top-14">Tailwind CSS</span>
                <span className="absolute right-6 top-16">TypeScript</span>
                <span className="absolute bottom-14 left-4">React</span>
                <span className="absolute bottom-10 right-8">Vercel</span>
                <span className="absolute bottom-3 left-10">Next.js</span>
                <span className="absolute bottom-5 right-4">Open AI API</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={stracked.logoUrl}
                alt="Stracked logo"
                className="relative size-24 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141a]/80 via-transparent to-transparent" />
              {stracked.liveUrl && (
                <a
                  href={stracked.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-brand group-hover:opacity-100"
                  aria-label="Open Stracked live site"
                >
                  <ArrowUpRight className="size-5" />
                </a>
              )}
            </div>

            <div className="p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                {stracked.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-brand">
                <a href={stracked.liveUrl} target="_blank" rel="noopener noreferrer">
                  {stracked.title}
                </a>
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {stracked.shortDescription}
              </p>
              <a
                href={stracked.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-opacity hover:opacity-80"
              >
                Launch App <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>

          {/* Live Project: AvianLog */}
          <Reveal
            delay={100}
            className="group overflow-hidden rounded-2xl border border-border bg-[#11141a] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(134,167,137,0.3)]"
          >
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-background">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.5]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, oklch(1 0 0 / 6%) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 6%) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none overflow-hidden font-mono text-[10px] leading-5 text-brand/25"
              >
                <span className="absolute left-3 top-2">Google AI Studio</span>
                <span className="absolute right-4 top-4">React 19 + Vite 8</span>
                <span className="absolute left-6 top-14">@google/genai</span>
                <span className="absolute right-6 top-16">IUCN Taxobox API</span>
                <span className="absolute bottom-14 left-4">IndexedDB</span>
                <span className="absolute bottom-10 right-8">Express + Node.js</span>
                <span className="absolute bottom-3 left-10">Tailwind CSS v4</span>
                <span className="absolute bottom-5 right-4">6-Digit PIN Sync</span>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avianlog.logoUrl}
                alt="AvianLog logo"
                className="relative size-28 rounded-2xl border border-white/10 object-cover shadow-2xl transition-transform duration-700 group-hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141a]/80 via-transparent to-transparent" />

              {avianlog.liveUrl && (
                <a
                  href={avianlog.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-brand group-hover:opacity-100"
                  aria-label="Open AvianLog live site"
                >
                  <ArrowUpRight className="size-5" />
                </a>
              )}
            </div>

            <div className="p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                {avianlog.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-brand">
                <a href={avianlog.liveUrl} target="_blank" rel="noopener noreferrer">
                  {avianlog.title}
                </a>
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {avianlog.shortDescription}
              </p>

              <a
                href={avianlog.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-opacity hover:opacity-80"
              >
                Launch App <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>

          {/* In Progress Project: ASPIRA */}
          <Reveal
            delay={180}
            className="group overflow-hidden rounded-2xl border border-border bg-[#11141a] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.25)] md:col-span-2 lg:col-span-1"
          >
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-background">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.5]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, oklch(1 0 0 / 6%) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 6%) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none overflow-hidden font-mono text-[10px] leading-5 text-brand/25"
              >
                <span className="absolute left-3 top-2">Manifest V3</span>
                <span className="absolute right-4 top-4">Web Workers</span>
                <span className="absolute left-6 top-14">ONNX WASM</span>
                <span className="absolute right-6 top-16">whisper-tiny.en</span>
                <span className="absolute bottom-14 left-4">properNouns.ts</span>
                <span className="absolute bottom-10 right-8">punctuation.ts</span>
                <span className="absolute bottom-3 left-10">TypeScript</span>
                <span className="absolute bottom-5 right-4">React</span>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={aspira.logoUrl}
                alt="ASPIRA logo"
                className="relative size-24 object-contain drop-shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-transform duration-700 group-hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141a]/80 via-transparent to-transparent" />

              {/* Status Badge */}
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md">
                <Clock className="size-3.5 text-brand" />
                In Progress
              </span>
            </div>

            <div className="p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                {aspira.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="mb-3 text-2xl font-bold transition-colors group-hover:text-brand">
                <a href={aspira.repoUrl} target="_blank" rel="noopener noreferrer">
                  {aspira.title}
                </a>
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {aspira.shortDescription}
              </p>

              {aspira.milestones && (
                <div className="mb-6 rounded-xl border border-border/80 bg-background/40 p-4">
                  <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                    Current Milestones
                  </p>
                  <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                    {aspira.milestones.map((milestone) => {
                      const isPending = milestone.startsWith('Pending verification')
                      return (
                        <li key={milestone} className="flex items-start gap-2">
                          {isPending ? (
                            <Clock className="mt-0.5 size-3.5 shrink-0 text-amber-400/90" />
                          ) : (
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                          )}
                          <span className="font-mono text-[11px] text-white/80">{milestone}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              <a
                href={aspira.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-opacity hover:opacity-80"
              >
                <Code2 className="size-4" /> View on GitHub
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
