'use client'

import { motion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Gauge,
  Globe2,
  MessageSquareText,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  Workflow,
} from 'lucide-react'
import { useState } from 'react'

const skillCards = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Premium interfaces with velocity and polish',
    accent: 'from-cyan-500/25 via-sky-500/15 to-violet-500/25',
    icon: Code2,
    tags: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Reliable systems and secure application logic',
    accent: 'from-emerald-500/20 via-teal-500/15 to-cyan-500/20',
    icon: Server,
    tags: ['Node.js', 'Express.js', 'Authentication', 'JWT', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured data and scalable architecture',
    accent: 'from-fuchsia-500/20 via-violet-500/15 to-indigo-500/20',
    icon: Database,
    tags: ['MongoDB', 'SQL', 'Database Design'],
  },
  {
    id: 'api',
    title: 'API Development',
    subtitle: 'Seamless integrations and client-server flow',
    accent: 'from-amber-500/20 via-orange-500/15 to-rose-500/20',
    icon: Workflow,
    tags: ['REST APIs', 'API Integration', 'Client-Server Architecture', 'Socket.IO'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Developer workflow optimized for quality and speed',
    accent: 'from-sky-500/20 via-cyan-500/15 to-emerald-500/20',
    icon: Wrench,
    tags: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Netlify', 'Render'],
  },
  {
    id: 'performance',
    title: 'Performance & SEO',
    subtitle: 'Fast, resilient, and discoverable experiences',
    accent: 'from-violet-500/20 via-indigo-500/15 to-sky-500/20',
    icon: Gauge,
    tags: ['SEO Optimization', 'Performance Optimization', 'Responsive Design', 'Cross-Browser Compatibility'],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    subtitle: 'Reliable delivery from strategy to launch',
    accent: 'from-teal-500/20 via-emerald-500/15 to-lime-500/20',
    icon: ShieldCheck,
    tags: ['Problem Solving', 'Client Communication', 'Feature Development', 'Deployment', 'Maintenance & Support'],
  },
] as const

function SkillCard({
  title,
  subtitle,
  accent,
  icon: Icon,
  tags,
  index,
}: {
  title: string
  subtitle: string
  accent: string
  icon: typeof Code2
  tags: readonly string[]
  index: number
}) {
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false })

  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.01 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setSpotlight({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          active: true,
        })
      }}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="group relative min-w-0 overflow-hidden rounded-md border border-slate-200/70 bg-white/62 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl transition-all duration-300 dark:border-slate-700/70 dark:bg-slate-900/58"
      style={{
        transformStyle: 'preserve-3d',
        boxShadow: spotlight.active
          ? `0 30px 80px rgba(15, 23, 42, 0.16), inset 0 1px 0 rgba(255,255,255,0.5)`
          : undefined,
      }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-70 transition duration-500 group-hover:opacity-95`}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: spotlight.active
            ? `radial-gradient(260px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255,255,255,0.22), transparent 60%)`
            : 'none',
        }}
      />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <h3 className="mt-3 break-words text-lg font-semibold text-slate-900 dark:text-white">{subtitle}</h3>
          </div>
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-white/70 bg-white/80 text-slate-800 shadow-sm transition duration-300 group-hover:-rotate-3 group-hover:scale-105 dark:border-slate-700/80 dark:bg-slate-950/80 dark:text-slate-100">
            <Icon size={20} />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag, tagIndex) => (
            <motion.span
              key={tag}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 + tagIndex * 0.03 }}
              className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[0.84rem] font-medium text-slate-700 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-200"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export function AboutSkillsSection() {
  return (
    <section className="relative w-full max-w-full overflow-hidden">
      <div className="relative z-10 min-w-0 max-w-full">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="w-full max-w-[330px] sm:max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/70 bg-white/80 px-4 py-2 text-sm font-semibold text-cyan-700 shadow-sm backdrop-blur dark:border-cyan-500/20 dark:bg-slate-900/70 dark:text-cyan-300">
            <Sparkles size={16} /> About Me
          </div>
          <h2 className="mt-6 max-w-full break-words text-2xl font-semibold leading-tight tracking-normal text-slate-900 min-[420px]:text-3xl sm:text-4xl lg:text-5xl dark:text-white">
            I craft <span className="break-words bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-600 bg-clip-text text-transparent [overflow-wrap:anywhere]">premium web experiences</span> for founders, teams, and clients who expect more.
          </h2>
          <p className="mt-5 max-w-full break-words text-base leading-8 text-slate-600 sm:max-w-3xl dark:text-slate-300">
            I&apos;m a full stack developer focused on building fast, modern, and high-converting products that feel as polished as they are reliable. From product strategy to launch, I bring thoughtful engineering and polished execution to real client work.
          </p>
          <div className="mt-6 flex max-w-full flex-wrap gap-3">
            {['Full Stack Development', 'Product-minded Engineering', 'Client-Focused Delivery'].map((item) => (
              <span key={item} className="max-w-full rounded-full border border-slate-200/80 bg-white/70 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur dark:border-slate-700/70 dark:bg-slate-950/70 dark:text-slate-200">
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 grid max-w-full gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-5">
            <motion.div
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.14, ease: 'easeOut' }}
              className="max-w-full rounded-md border border-white/70 bg-white/55 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/55"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                  <Cpu size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    Capabilities
                  </p>
                  <h3 className="break-words text-lg font-semibold text-slate-900 dark:text-white">A premium stack for modern products</h3>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {['React', 'Next.js', 'Node.js', 'MongoDB', 'REST APIs', 'SEO', 'Performance'].map((chip) => (
                  <span key={chip} className="rounded-full border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700/70 dark:bg-slate-950/70 dark:text-slate-200">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1">
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.18, ease: 'easeOut' }}
                className="rounded-md border border-slate-200/70 bg-white/55 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/55"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-white/80 text-slate-800 dark:bg-slate-950/70 dark:text-slate-100">
                    <Globe2 size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Global-ready builds</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Responsive, fast, and polished across devices</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
                className="rounded-md border border-slate-200/70 bg-white/55 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/55"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-white/80 text-slate-800 dark:bg-slate-950/70 dark:text-slate-100">
                    <MessageSquareText size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Clear collaboration</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Direct communication and thoughtful delivery</p>
                  </div>
                </div>
              </motion.div>
          </div>
        </div>

        <div className="mt-10">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-6 max-w-3xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-300">
              Technical Skills
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              A clean stack for fast, scalable, client-ready products.
            </h3>
          </motion.div>
        </div>

        <div className="grid max-w-full gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCards.map((card, index) => (
            <SkillCard key={card.id} {...card} index={index} />
          ))}
        </div>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-md border border-white/70 bg-white/55 px-5 py-4 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/55"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Available for freelance and contract work
            </p>
            <p className="mt-1 text-base font-medium text-slate-800 dark:text-slate-200">
              Building polished products from concept to launch with premium standards.
            </p>
          </div>
          <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
            Let&apos;s build something great <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
