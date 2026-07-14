'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import clsx from 'clsx'
import { navItems, profile } from '@/data/site'

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#f3faf8]/82 backdrop-blur-xl dark:border-slate-700/70 dark:bg-[#0b1728]/86">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-semibold">
          <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[#0b1728] text-white dark:bg-slate-100 dark:text-slate-950">HK</span>
          <span className="truncate text-slate-950 dark:text-white">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200/80 bg-[#f8fcfa]/74 p-1 shadow-sm dark:border-slate-700/80 dark:bg-[#132238]/74 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                pathname === item.href
                  ? 'bg-[#0b1728] text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-300',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() => setDark((current) => !current)}
            className="hidden size-10 place-items-center rounded-md border border-slate-200 bg-[#f8fcfa] text-slate-700 shadow-sm transition hover:border-teal-500 dark:border-slate-700 dark:bg-[#132238] dark:text-slate-200 sm:grid"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/contact" className="hidden rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 sm:inline-flex">
            Hire Me
          </Link>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
            className="absolute right-5 top-5 grid size-10 place-items-center rounded-md border border-slate-200 bg-[#f8fcfa] shadow-sm dark:border-slate-700 dark:bg-[#132238] lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-[#f3faf8] px-5 py-4 dark:border-slate-800 dark:bg-[#0b1728] lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link
                onClick={() => setOpen(false)}
                key={item.href}
                href={item.href}
                className={clsx(
                  'rounded-md px-3 py-3 text-sm font-semibold',
                  pathname === item.href
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900',
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
