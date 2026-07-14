import Link from 'next/link'
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Code2,
  Gauge,
  Globe2,
  Heart,
  Mail,
  MessageCircle,
  PlugZap,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { navItems, profile } from '@/data/site'

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp}`, icon: MessageCircle },
  { label: 'LinkedIn', href: profile.linkedin, icon: Globe2 },
  { label: 'GitHub', href: profile.github, icon: Code2 },
  { label: 'Fiverr', href: profile.fiverr, icon: BriefcaseBusiness },
] as const

const strengths = [
  { label: 'MERN Stack', icon: Code2 },
  { label: 'Dashboard Development', icon: BarChart3 },
  { label: 'Business Websites', icon: Globe2 },
  { label: 'API Integrations', icon: PlugZap },
  { label: 'Performance Focused', icon: Gauge },
  { label: 'Clean & Scalable Code', icon: ShieldCheck },
] as const

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071426] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/35 to-transparent" />
      <div className="pointer-events-none absolute left-10 top-10 h-64 w-64 rounded-full bg-teal-400/8 blur-3xl" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-64 w-64 rounded-full bg-cyan-400/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <section className="group relative overflow-hidden rounded-md border border-teal-300/22 bg-slate-900/48 p-4 shadow-[0_22px_70px_rgba(0,0,0,0.22)] transition duration-500 hover:border-teal-300/38 sm:p-5 lg:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_7%_15%,rgba(20,184,166,0.16),transparent_26%),linear-gradient(135deg,rgba(20,184,166,0.08),transparent_42%)]" />
          <div className="relative grid gap-5 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <div className="grid size-12 place-items-center rounded-full border border-teal-300/10 bg-white/8 text-teal-300 shadow-[0_18px_55px_rgba(20,184,166,0.12)] transition duration-500 group-hover:-translate-y-1 group-hover:rotate-3 sm:size-14">
              <Send size={25} />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-normal sm:text-2xl">
                Have a <span className="text-teal-300">project</span> in mind?
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">Let&apos;s build something that delivers real business value.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_18px_45px_rgba(20,184,166,0.24)] transition duration-300 hover:-translate-y-1 hover:bg-teal-300 hover:shadow-[0_22px_55px_rgba(20,184,166,0.34)]">
                Start a Project <ArrowUpRight size={17} />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-md border border-teal-300/28 bg-slate-950/30 px-5 py-2.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:bg-white/8 hover:text-teal-100">
                View My Work <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-7 border-t border-white/10 pt-7 lg:grid-cols-[1fr_1.1fr_1fr]">
          <div className="lg:border-r lg:border-white/10 lg:pr-10">
            <div className="flex items-center gap-4">
              <span className="grid size-10 place-items-center rounded-md border border-teal-300/35 bg-teal-300/8 font-bold text-teal-300 shadow-[0_16px_40px_rgba(20,184,166,0.12)]">
                HK
              </span>
              <div>
                <h3 className="font-bold">{profile.name}</h3>
                <p className="mt-1 text-sm font-semibold leading-5 text-teal-300">{profile.title}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md leading-7 text-slate-300">
              I build modern web applications, dashboards, and digital products that help businesses grow and operate efficiently.
            </p>
          </div>

          <nav className="lg:border-r lg:border-white/10 lg:px-10">
            <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-500">Navigation</h3>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-slate-200">
              {navItems.map((item, index) => (
                <span key={item.href} className="inline-flex items-center gap-3">
                  <Link href={item.href} className="transition duration-300 hover:-translate-y-0.5 hover:text-teal-300">
                    {item.label}
                  </Link>
                  {index < navItems.length - 1 ? <span className="text-teal-400">•</span> : null}
                </span>
              ))}
            </div>
          </nav>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-500">Let&apos;s Connect</h3>
            <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-5">
              {contactLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group text-center"
                >
                  <span className="mx-auto grid size-10 place-items-center rounded-md border border-white/10 bg-white/6 text-teal-300 shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition duration-300 group-hover:-translate-y-1 group-hover:border-teal-300/45 group-hover:bg-teal-300/10 group-hover:text-teal-200">
                    <Icon size={18} />
                  </span>
                  <span className="mt-2 block text-sm font-medium text-slate-300 transition group-hover:text-teal-200">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-md border border-white/10 bg-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:grid-cols-2 lg:grid-cols-6">
          {strengths.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center justify-center gap-2.5 border-white/10 px-3 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:bg-white/[0.055] hover:text-teal-200 sm:border-r last:border-r-0">
              <Icon size={18} className="text-teal-300" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <Heart size={16} className="fill-teal-300 text-teal-300" />
            Available for freelance projects worldwide.
          </p>
          <p className="inline-flex items-center gap-2">
            Built with Next.js, TypeScript & Tailwind CSS
            <span className="size-2 rounded-full bg-teal-300" />
          </p>
        </div>
      </div>
    </footer>
  )
}
