'use client'

import { FormEvent, useState } from 'react'
import { BriefcaseBusiness, CheckCircle2, Code2, Globe2, Mail, Send } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { profile } from '@/data/site'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    details: '',
  })

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = [
      `Hi Hitansh, I want to discuss a project.`,
      ``,
      `Name: ${form.name || 'Not provided'}`,
      `Email: ${form.email || 'Not provided'}`,
      `Project Type: ${form.projectType || 'Not provided'}`,
      ``,
      `Project Details:`,
      form.details || 'Not provided',
    ].join('\n')

    const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="mesh-bg text-slate-950 dark:text-white">
      <section className="mx-auto grid max-w-7xl gap-9 px-5 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <p className="font-semibold text-teal-700 dark:text-teal-300">Contact</p>
          <h1 className="mt-3 text-3xl font-bold tracking-normal sm:text-4xl lg:text-5xl">Have a website, dashboard, or full stack app in mind?</h1>
          <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
            Share your project idea, required features, timeline, and inspiration links. I will help shape it into a clear build plan.
          </p>
          <div className="mt-8 grid gap-3">
            <ContactLink icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactLink icon={Globe2} label="LinkedIn" value="linkedin.com/in/hitanshkansal" href={profile.linkedin} />
            <ContactLink icon={Code2} label="GitHub" value="github.com/hitanshkansal" href={profile.github} />
            <ContactLink icon={BriefcaseBusiness} label="Fiverr" value="fiverr.com/hitanshkansal" href={profile.fiverr} />
          </div>
        </Reveal>

        <Reveal className="glass rounded-md p-5 sm:p-6">
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" placeholder="Your name" value={form.name} onChange={(value) => updateField('name', value)} required />
              <Field label="Email" placeholder="you@company.com" type="email" value={form.email} onChange={(value) => updateField('email', value)} required />
            </div>
            <Field label="Project type" placeholder="Website, dashboard, MERN app..." value={form.projectType} onChange={(value) => updateField('projectType', value)} required />
            <label className="block">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Project details <span className="text-teal-700 dark:text-teal-300">*</span></span>
              <textarea
                className="mt-2 min-h-36 w-full rounded-md border border-slate-300 bg-[#f8fcfa]/82 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-teal-500 dark:border-slate-700 dark:bg-[#132238]/72"
                placeholder="Tell me what you want to build, your goals, and preferred timeline."
                value={form.details}
                onChange={(event) => updateField('details', event.target.value)}
                required
              />
            </label>
            <div className="rounded-md border border-teal-200 bg-teal-50/70 p-3 text-sm text-slate-600 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-slate-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-700 dark:text-teal-300" />
                <span>Your details will open in WhatsApp as a ready-to-send message.</span>
              </div>
            </div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-700 px-6 py-3 font-semibold text-white shadow-[0_14px_35px_rgba(15,118,110,0.18)] transition hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-[0_18px_45px_rgba(15,118,110,0.26)]">
              Send Project Inquiry <Send size={18} />
            </button>
          </form>
        </Reveal>
      </section>
    </main>
  )
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  type?: string
  required?: boolean
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label} {required ? <span className="text-teal-700 dark:text-teal-300">*</span> : null}
      </span>
      <input
        type={type}
        className="mt-2 w-full rounded-md border border-slate-300 bg-[#f8fcfa]/82 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-teal-500 dark:border-slate-700 dark:bg-[#132238]/72"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </label>
  )
}

function ContactLink({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href: string }) {
  return (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} className="flex items-center gap-3 rounded-md border border-slate-300/70 bg-[#f8fcfa]/76 p-4 transition hover:border-teal-500 dark:border-slate-700 dark:bg-[#132238]/72">
      <Icon className="shrink-0 text-teal-700 dark:text-teal-300" size={20} />
      <span className="font-semibold">{label}</span>
      <span className="truncate text-slate-500 dark:text-slate-400">{value}</span>
    </a>
  )
}
