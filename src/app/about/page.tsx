import { AboutSkillsSection } from '@/components/about-skills-section'

export default function AboutPage() {
  return (
    <main className="mesh-bg overflow-x-hidden text-slate-950 dark:text-white">
      <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
        <AboutSkillsSection />
      </section>
    </main>
  )
}
