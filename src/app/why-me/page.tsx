import Link from 'next/link'
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Gauge,
  Layers3,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { FloatCard, Reveal } from '@/components/motion'

const pillars = [
  {
    title: 'Business Thinking',
    label: 'Pillar 01 - Strategy',
    text: 'I start with the outcome, not the stack. Every decision is weighed against what actually moves the product and business forward.',
    icon: BrainCircuit,
    points: ['Goals before implementation', 'Impact over unnecessary features', 'Practical product decisions'],
  },
  {
    title: 'Technical Execution',
    label: 'Pillar 02 - Build',
    text: 'I build production-grade web applications with clean full-stack architecture, reliable APIs, responsive UI, and performance in mind.',
    icon: Code2,
    points: ['MERN and Next.js development', 'Scalable architecture', 'Performance-focused delivery'],
  },
  {
    title: 'Reliable Collaboration',
    label: 'Pillar 03 - Partnership',
    text: 'You always know where the project stands. No confusing handoffs, no silence, and no surprises near delivery.',
    icon: MessagesSquare,
    points: ['Clear communication', 'Transparent progress updates', 'Maintainable handover'],
  },
] as const

const trustItems = [
  'Production Project Experience',
  'MERN Stack Specialist',
  'Dashboard & Analytics Development',
  'Real Business Applications',
  'Performance-Focused Development',
] as const

const workflow = [
  { label: 'Think', text: 'Understand goals before building', icon: BrainCircuit },
  { label: 'Plan', text: 'Choose a practical product path', icon: Layers3 },
  { label: 'Build', text: 'Develop clean full-stack features', icon: Gauge },
  { label: 'Polish', text: 'Refine UX, speed, and quality', icon: Sparkles },
] as const

const proofStats = [
  { value: '01', label: 'Business goals clarified first' },
  { value: '02', label: 'Architecture built to scale' },
  { value: '03', label: 'Polished delivery and support' },
] as const

export default function WhyMePage() {
  return (
    <main className="mesh-bg overflow-x-hidden text-slate-950 dark:text-white">
      <section className="relative px-5 py-14 lg:px-8 lg:py-20">
        <div className="pointer-events-none absolute left-0 top-10 h-80 w-1/2 bg-gradient-to-r from-teal-100/65 to-transparent blur-3xl dark:from-teal-400/10" />
        <div className="pointer-events-none absolute right-0 top-24 h-80 w-1/3 bg-gradient-to-l from-cyan-100/70 to-transparent blur-3xl dark:from-cyan-400/10" />
        <Reveal className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/75 px-3 py-1 text-sm font-semibold text-teal-700 shadow-sm dark:border-teal-400/20 dark:bg-white/5 dark:text-teal-300">
              <Sparkles size={15} />
              Why Clients Choose Me
            </div>
            <h1 className="mt-6 max-w-full break-words text-2xl font-semibold leading-tight tracking-normal text-slate-900 min-[420px]:text-3xl sm:text-4xl lg:text-5xl dark:text-white">
              More than a developer. A{' '}
              <span className="break-words bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-600 bg-clip-text text-transparent [overflow-wrap:anywhere]">
                product partner
              </span>{' '}
              who builds for business outcomes.
            </h1>
          </div>
          <div className="lg:pb-3">
            <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              I help founders, agencies, and business owners turn ideas into reliable web applications with clean execution, thoughtful UX, and long-term maintainability.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {proofStats.map((stat) => (
                <div key={stat.value} className="group border-l border-slate-200 py-2 pl-4 transition duration-300 hover:border-teal-500 dark:border-slate-800">
                  <p className="text-2xl font-bold text-teal-700 transition duration-300 group-hover:translate-x-1 dark:text-teal-300">{stat.value}</p>
                  <p className="mt-2 text-sm leading-5 text-slate-600 dark:text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-slate-300/60 bg-[#edf6f3]/48 px-5 py-12 lg:px-8 dark:border-slate-700/70 dark:bg-[#0d1b2d]/42">
        <Reveal className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {pillars.map(({ title, label, text, icon: Icon, points }) => (
            <FloatCard key={title} className="group relative min-h-[340px] overflow-hidden rounded-md border border-slate-300/70 bg-[#f8fcfa]/78 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.07)] transition duration-300 hover:border-teal-200 hover:shadow-[0_28px_90px_rgba(15,118,110,0.13)] dark:border-slate-700/80 dark:bg-[#132238]/76">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-transparent opacity-70" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-teal-100/70 blur-3xl transition duration-500 group-hover:scale-125 dark:bg-teal-400/10" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">{label}</p>
                <div className="mt-7 grid size-12 place-items-center rounded-md border border-teal-200 bg-teal-50 text-teal-700 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:bg-teal-700 group-hover:text-white dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300">
                  <Icon size={22} />
                </div>
                <h2 className="mt-7 text-xl font-bold tracking-normal text-slate-950 dark:text-white">{title}</h2>
                <p className="mt-3 text-[0.95rem] leading-7 text-slate-600 dark:text-slate-300">{text}</p>
                <div className="mt-6 space-y-3">
                  {points.map((point) => (
                    <div key={point} className="flex items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                      <span className="size-1.5 rounded-full bg-teal-600 shadow-[0_0_0_4px_rgba(13,148,136,0.10)] dark:bg-teal-300" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </FloatCard>
          ))}
        </Reveal>
      </section>

      <section className="px-5 py-12 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-start">
          <div className="sticky top-24">
            <div className="inline-flex size-11 items-center justify-center rounded-md bg-teal-50 text-teal-700 ring-1 ring-teal-200 dark:bg-teal-400/10 dark:text-teal-300 dark:ring-teal-400/20">
              <ShieldCheck size={20} />
            </div>
            <h3 className="mt-4 max-w-sm text-2xl font-bold tracking-normal sm:text-3xl">Trust signals clients care about.</h3>
            <p className="mt-4 max-w-md leading-8 text-slate-600 dark:text-slate-300">
              The work is planned, built, and polished around business results instead of just adding another template online.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {trustItems.map((item) => (
              <div key={item} className="flex min-h-20 items-center gap-4 rounded-md border border-slate-300/70 bg-[#f8fcfa]/72 p-4 text-[0.95rem] font-semibold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-[#fbfefd] hover:shadow-lg dark:border-slate-700/80 dark:bg-[#132238]/62 dark:text-slate-300">
                <CheckCircle2 size={19} className="shrink-0 text-teal-700 dark:text-teal-300" />
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-5 pb-16 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-4">
          {workflow.map(({ label, text, icon: Icon }, index) => (
            <div key={label} className="group border-t border-slate-200 py-6 transition duration-300 hover:border-teal-500 dark:border-slate-800">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-teal-700 dark:text-teal-300">0{index + 1}</span>
                <Icon size={18} className="text-slate-400 transition duration-300 group-hover:-translate-y-1 group-hover:text-teal-700 dark:group-hover:text-teal-300" />
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-normal">{label}</h3>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="bg-[#071426] px-5 py-14 text-white lg:px-8 lg:py-16">
        <Reveal className="relative mx-auto grid max-w-7xl gap-10 overflow-hidden lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div className="pointer-events-none absolute left-1/3 top-0 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1 text-sm font-semibold text-teal-100">
              <Rocket size={15} />
              Ready for business-focused execution
            </div>
            <h2 className="mt-6 max-w-4xl break-words text-2xl font-semibold leading-tight tracking-normal text-white min-[420px]:text-3xl sm:text-4xl lg:text-5xl">
              Looking for a developer who understands both business and technology?
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-slate-300">
              I build websites, dashboards, and full-stack applications that are designed to solve problems, not just showcase technology.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-400 px-6 py-3 font-bold text-slate-950 shadow-[0_14px_35px_rgba(20,184,166,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-teal-300 hover:shadow-[0_18px_45px_rgba(20,184,166,0.35)]">
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/16 bg-white/8 px-6 py-3 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/14">
                View My Work <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="relative grid gap-3">
            {['Business-first planning', 'Clean full-stack execution', 'Polished user experience'].map((item) => (
              <div key={item} className="rounded-md border border-white/10 bg-white/8 p-5 font-semibold text-slate-200 transition duration-300 hover:-translate-x-1 hover:bg-white/12">
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  )
}
