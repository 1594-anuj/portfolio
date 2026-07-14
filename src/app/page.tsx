import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { FloatCard, Reveal } from '@/components/motion'
import { ProjectCard } from '@/components/project-card'
import { profile, projects, services } from '@/data/site'

const primaryServices = new Set(['Full Stack Web Development', 'MERN Stack Applications', 'Admin Dashboards'])

const serviceCopy: Record<string, { title: string; badge?: string }> = {
  'Full Stack Web Development': { title: 'Launch-Ready Full Stack Products', badge: 'Core Service' },
  'MERN Stack Applications': { title: 'Scalable MERN Business Applications', badge: 'High Demand' },
  'Admin Dashboards': { title: 'Dashboards That Clarify Operations', badge: 'Client Favorite' },
  'React & Next.js Development': { title: 'Fast React & Next.js Interfaces' },
  'API Integration': { title: 'Reliable API & Automation Workflows' },
  'Performance Optimization': { title: 'Speed, SEO & Conversion Cleanup' },
  'Business Websites': { title: 'Business Websites Built to Convert' },
  'Feature Development & Fixes': { title: 'Feature Builds & Bug Fixes' },
}

export default function Home() {
  return (
    <main className="mesh-bg overflow-x-hidden text-slate-950 dark:text-white">
      <section className="relative isolate min-h-[calc(92svh-76px)] overflow-hidden bg-[#071426]">
        <Image
          src="/hero-workspace.png"
          alt="Premium developer workspace with laptop and warm editorial lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426]/92 via-[#071426]/68 to-[#071426]/16" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_25%,rgba(15,118,110,0.28),transparent_32%),linear-gradient(to_top,rgba(7,20,38,0.68),transparent_42%)]" />
        <div className="relative mx-auto flex min-h-[calc(92svh-76px)] max-w-7xl items-center px-5 py-16 lg:px-8">
          <Reveal className="mobile-clamp max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/35 bg-white/10 px-4 py-2 text-sm font-semibold text-teal-100 shadow-2xl shadow-teal-950/20 backdrop-blur-md">
              <Sparkles size={16} /> {profile.title}
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.05] tracking-normal text-white sm:text-5xl lg:text-[3.4rem]">
              Hi, I&apos;m Hitansh Kansal
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-100/88 sm:text-[1.05rem]">
              I build fast, scalable, business-focused web applications for founders, agencies, and Fiverr clients who need polished products that work beautifully.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold text-slate-100">
              {['Next.js apps', 'MERN products', 'Dashboards & APIs'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-2 shadow-sm backdrop-blur-md">
                  <CheckCircle2 size={16} className="text-teal-200" />
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/#services" className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-500 px-7 py-3 font-semibold text-slate-950 shadow-2xl shadow-teal-950/25 transition hover:-translate-y-0.5 hover:bg-teal-300">
                Explore my services <ArrowRight size={18} />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/18">
                View projects
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="border-y border-slate-300/60 bg-[#edf6f3]/72 py-16 dark:border-slate-700/70 dark:bg-[#0d1b2d]/70">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="font-semibold text-teal-700 dark:text-teal-300">Services</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">High-value development services for business owners and Fiverr clients.</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, text, icon: Icon }) => (
              <FloatCard key={title} className={`group relative overflow-hidden rounded-md p-5 transition duration-300 ${primaryServices.has(title) ? 'border border-teal-300/50 bg-white/86 shadow-2xl shadow-teal-900/10 dark:border-teal-400/25 dark:bg-slate-900/82' : 'glass'}`}>
                {primaryServices.has(title) && (
                  <span className="absolute right-4 top-4 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-400/15 dark:text-teal-200">
                    {serviceCopy[title].badge}
                  </span>
                )}
                <span className={`grid size-12 place-items-center rounded-md transition duration-300 group-hover:-translate-y-1 ${primaryServices.has(title) ? 'bg-teal-700 text-white shadow-lg shadow-teal-700/20' : 'bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300'}`}>
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-lg font-semibold leading-snug">{serviceCopy[title]?.title ?? title}</h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-slate-600 dark:text-slate-300">{text}</p>
              </FloatCard>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-semibold text-teal-700 dark:text-teal-300">Featured Work</p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl">Real project work with screenshots, links, and business context.</h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 font-semibold text-teal-700 dark:text-teal-300">
            View all case studies <ArrowRight size={18} />
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-7">
          {projects.slice(0, 2).map((project, index) => (
            <ProjectCard key={project.slug} project={project} featured={index === 0} />
          ))}
        </div>
      </section>

    </main>
  )
}
