import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Target, TrendingUp, Wrench } from 'lucide-react'
import { FloatCard } from '@/components/motion'
import type { projects } from '@/data/site'

type Project = (typeof projects)[number]

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Icon = project.icon

  return (
    <FloatCard className="group h-full">
      <article className={`h-full overflow-hidden rounded-md border transition duration-300 ${featured ? 'border-teal-300/60 bg-white/86 shadow-2xl shadow-teal-950/12 dark:border-teal-400/30 dark:bg-slate-900/82' : 'glass border-slate-200/70 dark:border-slate-700/70'}`}>
        <div className="grid gap-0 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative min-h-64 overflow-hidden bg-slate-950 lg:min-h-full">
            <Image src={project.images[0]} alt={`${project.title} screenshot`} fill sizes="(max-width: 1024px) 100vw, 38vw" className="object-cover object-left-top opacity-92 transition duration-700 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/84 via-slate-950/22 to-transparent" />
            {featured && (
              <div className="absolute left-5 top-5 rounded-full border border-teal-200/40 bg-teal-400/18 px-3 py-1 text-sm font-bold text-teal-100 backdrop-blur-md">
                Flagship Case Study
              </div>
            )}
            <div className="absolute bottom-5 left-5 right-5">
              <span className="rounded-full bg-white/16 px-3 py-1 text-sm font-semibold text-white backdrop-blur">{project.category}</span>
              <h3 className="mt-3 text-2xl font-bold tracking-normal text-white sm:text-3xl">{project.title}</h3>
            </div>
          </div>
          <div className="p-5 lg:p-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-200">
                <Icon size={16} /> {project.highlight}
              </span>
              {featured && <span className="rounded-full bg-slate-950 px-3 py-1 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">Most Business Impact</span>}
            </div>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {project.metrics.map(([value, label]) => (
                <div key={label} className={`rounded-md border p-3.5 transition duration-300 group-hover:-translate-y-0.5 ${featured ? 'border-teal-200 bg-teal-50/80 dark:border-teal-400/20 dark:bg-teal-400/10' : 'border-slate-200 bg-white/70 dark:border-slate-700 dark:bg-slate-900/70'}`}>
                  <p className="text-2xl font-bold text-slate-950 dark:text-white">{value}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <ProofBlock icon={Target} title="Problem Solved" text={project.challenge} />
              <ProofBlock icon={Wrench} title="Key Features" text={project.features.slice(0, 3).join(', ')} />
              <ProofBlock icon={TrendingUp} title="Business Impact" text={project.impact} />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.features.slice(0, 5).map((feature) => (
                <span key={feature} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/54 px-3 py-1 text-sm text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-300 dark:border-slate-700 dark:bg-slate-950/30 dark:text-slate-300">
                  <CheckCircle2 size={14} className="text-teal-700 dark:text-teal-300" /> {feature}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={`/projects#${project.slug}`} className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-700 px-5 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-lg hover:shadow-teal-700/20">
                View Case Study <ArrowUpRight size={18} />
              </Link>
              <a href={project.url} target="_blank" className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white/80 px-5 py-3 font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-teal-600 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white">
                Live Project <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </article>
    </FloatCard>
  )
}

function ProofBlock({ icon: Icon, title, text }: { icon: typeof Target; title: string; text: string }) {
  return (
    <div className="rounded-md border border-slate-200/80 bg-white/58 p-4 dark:border-slate-700/80 dark:bg-slate-950/24">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
        <Icon size={15} className="text-teal-700 dark:text-teal-300" />
        {title}
      </div>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
    </div>
  )
}
