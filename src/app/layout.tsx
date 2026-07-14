import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hitansh Kansal | Full Stack Developer & MERN Stack Specialist',
  description:
    'Premium full stack developer portfolio for business websites, dashboards, MERN applications, API integrations, and performance-focused web apps.',
  keywords: [
    'Hitansh Kansal',
    'Full Stack Developer',
    'MERN Stack Developer',
    'Next.js Developer',
    'React Developer',
    'Fiverr web developer',
    'business web applications',
  ],
  authors: [{ name: 'Hitansh Kansal' }],
  creator: 'Hitansh Kansal',
  openGraph: {
    title: 'Hitansh Kansal | Full Stack Developer',
    description:
      'Building fast, scalable, and business-focused web applications with React, Next.js, Node.js, and MongoDB.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hitansh Kansal | Full Stack Developer',
    description:
      'Premium freelancer portfolio for modern websites, dashboards, and custom web applications.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
