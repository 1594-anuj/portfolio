import { AlertTriangle, ArrowUpRight, CheckCircle2, Code2, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { ProjectGallery } from '@/components/project-gallery'
import { projects } from '@/data/site'

const caseStudyBlocks: Record<
  string,
  {
    icon: LucideIcon
    eyebrow: string
    accent: string
    iconStyle: string
    titleStyle: string
  }
> = {
  Challenge: {
    icon: AlertTriangle,
    eyebrow: 'Problem',
    accent: 'before:bg-amber-400',
    iconStyle: 'bg-amber-50 text-amber-700 ring-amber-200/70 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20',
    titleStyle: 'text-amber-950 dark:text-amber-100',
  },
  Solution: {
    icon: Code2,
    eyebrow: 'Build',
    accent: 'before:bg-teal-500',
    iconStyle: 'bg-teal-50 text-teal-700 ring-teal-200/70 dark:bg-teal-400/10 dark:text-teal-300 dark:ring-teal-400/20',
    titleStyle: 'text-teal-950 dark:text-teal-100',
  },
  Impact: {
    icon: TrendingUp,
    eyebrow: 'Result',
    accent: 'before:bg-emerald-500',
    iconStyle: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20',
    titleStyle: 'text-emerald-950 dark:text-emerald-100',
  },
}

export default function ProjectsPage() {
  return (
    <main className="mesh-bg overflow-x-hidden text-slate-950 dark:text-white">
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="font-semibold text-teal-700 dark:text-teal-300">Projects</p>
          <h1 className="mt-3 max-w-full break-words text-2xl font-semibold leading-tight tracking-normal text-slate-900 min-[420px]:text-3xl sm:text-4xl lg:text-5xl dark:text-white">
            Case studies built around business impact, UI quality, and full-stack execution.
          </h1>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            These projects show production features, client websites, dashboards, real-time workflows, and responsive application design.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8">
          {projects.map((project) => (
            <Reveal key={project.slug} id={project.slug} className="glass overflow-hidden rounded-md p-5 lg:p-6">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <p className="font-semibold text-teal-700 dark:text-teal-300">{project.category}</p>
                  <h2 className="mt-2 text-2xl font-bold tracking-normal sm:text-3xl">{project.title}</h2>
                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
                </div>
                <a href={project.url} target="_blank" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800">
                  Open Live Project <ArrowUpRight size={18} />
                </a>
              </div>

              <ProjectGallery images={project.images} title={project.title} />

              <div className="mt-7 grid gap-4 md:grid-cols-3">
                <InfoBlock title="Challenge" text={project.challenge} />
                <InfoBlock title="Solution" text={project.solution} />
                <InfoBlock title="Impact" text={project.impact} />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.features.map((feature) => (
                  <span key={feature} className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-[#f8fcfa]/72 px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-[#132238]/70 dark:text-slate-300">
                    <CheckCircle2 size={14} className="text-teal-700 dark:text-teal-300" /> {feature}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}

function InfoBlock({ title, text }: { title: string; text: string }) {
  const block = caseStudyBlocks[title] ?? caseStudyBlocks.Solution
  const Icon = block.icon

  return (
    <div className={`group relative overflow-hidden rounded-md border border-slate-300/70 bg-[#f8fcfa]/84 p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)] transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-1 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_22px_60px_rgba(15,23,42,0.11)] dark:border-slate-700/80 dark:bg-[#132238]/82 dark:hover:border-slate-600 ${block.accent}`}>
      <div className={`grid size-10 place-items-center rounded-md ring-1 transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${block.iconStyle}`}>
        <Icon size={18} />
      </div>
      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">{block.eyebrow}</p>
        <h3 className={`mt-2 text-lg font-bold tracking-normal ${block.titleStyle}`}>{title}</h3>
      </div>
      <p className="mt-3 max-w-prose text-[0.95rem] leading-7 text-slate-600 dark:text-slate-300">{text}</p>
    </div>
  )
}
