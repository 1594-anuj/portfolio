import {
  BarChart3,
  Bug,
  Code2,
  Database,
  Gauge,
  Globe2,
  LayoutDashboard,
  PlugZap,
  Server,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const profile = {
  name: 'Hitansh Kansal',
  title: 'Full Stack Developer | MERN Stack Specialist',
  tagline: 'Building Fast, Scalable & Business-Focused Web Applications',
  email: 'anshkansal09@gmail.com',
  whatsapp: '918126216964',
  linkedin: 'https://www.linkedin.com/in/hitanshkansal',
  github: 'https://github.com/hitanshkansal',
  fiverr: 'https://www.fiverr.com/hitanshkansal',
}

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About Me', href: '/about' },
  { label: 'Why Me', href: '/why-me' },
  { label: 'Contact', href: '/contact' },
]

export const services: Array<{ title: string; text: string; icon: LucideIcon }> = [
  { title: 'Full Stack Web Development', text: 'Complete business-ready web applications with front-end polish, backend APIs, and deployment structure.', icon: Code2 },
  { title: 'React & Next.js Development', text: 'Fast, SEO-friendly interfaces built with clean components, modern routing, and conversion-focused UI.', icon: Globe2 },
  { title: 'MERN Stack Applications', text: 'Scalable MongoDB, Express, React, and Node.js products with authentication and real business workflows.', icon: Database },
  { title: 'Admin Dashboards', text: 'Dashboards for monitoring, reporting, filtering, analytics, and day-to-day business operations.', icon: LayoutDashboard },
  { title: 'API Integration', text: 'Third-party APIs, forms, automation flows, authentication, reporting, and data connections.', icon: PlugZap },
  { title: 'Performance Optimization', text: 'Speed improvements, responsive fixes, Core Web Vitals, SEO improvements, and UI cleanup.', icon: Gauge },
  { title: 'Business Websites', text: 'Professional websites that present services clearly and turn visitors into qualified inquiries.', icon: Server },
  { title: 'Feature Development & Fixes', text: 'Focused feature additions, UI improvements, and bug fixes for existing production applications.', icon: Bug },
]

export const skillGroups = [
  ['Frontend', ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express.js']],
  ['Database', ['MongoDB', 'SQL']],
  ['Tools', ['Git', 'GitHub', 'Postman', 'Socket.IO', 'VS Code']],
] as const

export const projects = [
  {
    title: 'Orion Group of Hotels',
    slug: 'orion-group-of-hotels',
    category: 'Professional Client Work',
    url: 'https://theasar.com/',
    highlight: 'Strongest featured project',
    description: 'Production hotel-industry applications for booking, analytics, reporting, SEO, and operational visibility.',
    challenge: 'The business needed reliable digital workflows across traffic monitoring, booking insights, automated reporting, and property discovery.',
    solution: 'Implemented dashboard features, traffic analytics, PDF reports, automatic email flows, UI/UX improvements, API integrations, and SEO improvements.',
    impact: 'Improved operational clarity, reduced manual reporting work, and strengthened the digital booking experience for hotel customers.',
    images: ['/projects/img1.png', '/projects/img2.png', '/projects/img3.png', '/projects/img4.png'],
    features: ['Dashboard Development', 'Traffic Monitoring System', 'Automatic Email Generator', 'PDF Report Generation', 'UI/UX Improvements', 'API Integrations', 'Performance Optimization', 'SEO Improvements'],
    metrics: [['11,089', 'tracked visitors'], ['18', 'confirmed bookings'], ['66%', 'mobile users']],
    accent: 'from-teal-500 to-sky-500',
    icon: BarChart3,
  },
  {
    title: 'Campus Connect',
    slug: 'campus-connect',
    category: 'Full Stack Product',
    url: 'https://campus-connect-chi-seven.vercel.app/',
    highlight: 'Advanced MERN product',
    description: 'A student networking platform with authentication, content sharing, real-time chat, Q&A, and product-style social workflows.',
    challenge: 'Students needed a focused platform for projects, jobs, reviews, messages, community questions, and educational collaboration.',
    solution: 'Built a MERN stack product with JWT auth, OTP verification, posting flows, real-time chat, community discussions, responsive UI, and scalable APIs.',
    impact: 'Demonstrates full-stack product thinking, secure user flows, real-time features, and modern application architecture.',
    images: ['/projects/img5.png', '/projects/img6.png', '/projects/img7.png', '/projects/img8.png'],
    features: ['JWT Authentication', 'OTP Verification', 'Real-Time Chat', 'Community Discussions', 'Post Sharing', 'Scalable Backend APIs', 'Responsive Design'],
    metrics: [['MERN', 'stack product'], ['Real-time', 'chat flows'], ['JWT', 'secure auth']],
    accent: 'from-indigo-500 to-violet-500',
    icon: Code2,
  },
  {
    title: 'Vignaharta Events',
    slug: 'vignaharta-events',
    category: 'Client Website',
    url: 'https://nimble-khapse-0434cf.netlify.app/',
    highlight: 'Business website',
    description: 'Responsive event decoration website focused on brand presentation, service discovery, and inquiry generation.',
    challenge: 'The business needed a professional web presence to showcase services, values, contact details, and event planning credibility.',
    solution: 'Created a polished responsive website with hero branding, services, core values, contact sections, and clear visitor navigation.',
    impact: 'Improved online presentation and gave potential customers a direct path to understand services and contact the business.',
    images: ['/projects/img9.png', '/projects/img10.png', '/projects/img11.png'],
    features: ['Modern Design', 'Mobile Responsive Layout', 'Service Showcase', 'Inquiry Generation', 'Contact Forms', 'Business Branding'],
    metrics: [['Client', 'website'], ['Responsive', 'layout'], ['Inquiry', 'focused']],
    accent: 'from-sky-500 to-blue-600',
    icon: Globe2,
  },
] as const

export const whyMe = [
  'Clean and maintainable code that is easy to extend.',
  'Fast communication with clear updates during development.',
  'Reliable delivery with a practical business-first mindset.',
  'Scalable architecture for features that can grow over time.',
  'Strong attention to detail across UI, UX, performance, and responsiveness.',
  'Conversion-focused design that helps visitors become real project inquiries.',
]
