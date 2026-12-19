export const profile = {
  name: 'Chandra Pratap Singh',
  firstName: 'Chandra',
  title: 'Senior Front-End Developer',
  roles: ['React & TypeScript Specialist', 'Web Performance Obsessive', 'Accessibility Advocate', 'Tech Lead & Mentor'],
  location: 'Bengaluru, India',
  email: 'chandrapratap321@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chandra-pratap-singh-engineer/',
  github: 'https://github.com/chandra-pratap-singh',
  cv: '/Chandra-Pratap-Singh-CV.pdf',
  yoe: '7+',
  summary:
    'Senior front-end developer with 7+ years of experience architecting high-performance, accessible enterprise web applications using React, Next.js, and TypeScript. A technical leader who optimizes Core Web Vitals, scales UI design systems, and mentors engineering teams.',
  /** Update to your live production domain (used for canonical, Open Graph, sitemap, robots). */
  siteUrl: 'https://chandra-pratap-singh.github.io',
  ogImage: '/og-image.png',
  keywords: [
    'Chandra Pratap Singh',
    'Senior Front-End Developer',
    'React Developer',
    'TypeScript Developer',
    'Next.js Developer',
    'Front-End Engineer Bengaluru',
    'Web Performance',
    'WCAG Accessibility',
    'Tech Lead',
    'EPAM Systems',
    'Uber Front-End',
  ],
};

export const stats = [
  { value: 12000, suffix: '+', label: 'Daily active drivers served', note: '~150 production releases' },
  { value: 70, suffix: '%', label: 'Drop in user-reported bugs', note: 'in 6 months via WCAG AA fixes' },
  { value: 32, suffix: '%', label: 'Smaller bundle size', note: 'code splitting + asset compression' },
  { value: 40, suffix: '%', label: 'More reliable audio capture', note: 'on low-bandwidth networks' },
];

export const experience = [
  {
    company: 'Uber',
    via: 'EPAM Systems',
    role: 'Senior Front-End Developer',
    period: '06/2022 — Present',
    current: true,
    groups: [
      {
        name: 'Earner Platform',
        points: [
          'Served as Tech Lead, leading a team of engineers and architecting the core React and TypeScript infrastructure: authentication, route guards, internationalization (i18n) and CI/CD pipelines that enable configuration-driven gig releases.',
          'Onboarded 5+ data-collection task workflows onto one unified framework to accelerate time-to-market.',
          'Engineered a resilient browser audio-capture pipeline with offline storage, real-time client-side validation and automated error logging with Sentry, increasing recording reliability by 40% in low-bandwidth, low-connectivity environments.',
          'Cut bundle size by 32% through code splitting and asset compression.',
          'Drove a 70% drop in user-reported bugs within 6 months through WCAG AA fixes and analytics instrumentation.',
          'Mentored 5 junior and mid-level engineers on React/TypeScript best practices and automated testing (Jest, Cypress, Storybook), keeping 90%+ unit test coverage across ~150 incremental releases for 12,000+ daily active drivers.',
        ],
      },
      {
        name: 'Financial Risk Management Platform',
        points: [
          'Led front-end delivery with React and TypeScript across 4 agile teams, building dynamic table components (inline editing, row locking), request wizards and role-based access control (RBAC) to streamline operations for 500+ internal users.',
        ],
      },
      {
        name: 'Customer Support & Internal Admin Tools',
        points: [
          'Architected high-impact customer support and internal administration tools, including an in-app automated refund module that reduced ticket resolution time by 25% and a real-time collaborative chat system.',
        ],
      },
    ],
  },
  {
    company: 'CareCloud',
    via: 'EPAM Systems',
    role: 'Senior Front-End Developer',
    period: '03/2022 — 05/2022',
    current: false,
    groups: [
      {
        name: 'EMR System for US healthcare',
        points: [
          'Rebuilt the chat module with Twilio, improving communication and increasing retention by 15%.',
          'Refined UI/UX through usability feedback, reducing support tickets by 25%.',
        ],
      },
    ],
  },
  {
    company: 'WoundTech',
    via: 'EPAM Systems',
    role: 'Senior Front-End Developer',
    period: '02/2020 — 03/2022',
    current: false,
    groups: [
      {
        name: 'Medical Care System',
        points: [
          'Translated 40+ Figma designs into responsive, WCAG-compliant UI with cross-functional teams.',
          'Reached 90% test coverage and cut bug reports by 50% through early issue detection.',
        ],
      },
    ],
  },
];

export const projects = [
  {
    id: 'earner-platform',
    title: 'Earner Platform',
    kind: 'Platform architecture',
    overview:
      'The platform drivers use every day to complete gig and data-collection tasks. I led the team that built it, so new kinds of tasks launch by changing settings instead of building a new app.',
    technical:
      'React and TypeScript core with authentication, route guards, i18n and CI/CD for configuration-driven releases. 5+ workflows onboarded, 90%+ test coverage.',
    metrics: ['12,000+ daily active drivers', '~150 releases', '90%+ test coverage'],
    tags: ['React', 'TypeScript', 'i18n', 'CI/CD', 'Jest', 'Cypress', 'Storybook'],
  },
  {
    id: 'audio-capture',
    title: 'Resilient Audio Capture',
    kind: 'Browser pipeline',
    overview:
      'A recording feature that keeps working on weak internet. Recordings are saved on the device if the connection drops, checked as they are made, and problems are reported automatically.',
    technical:
      'Browser audio-capture pipeline in TypeScript with offline storage, real-time client-side validation and Sentry error logging.',
    metrics: ['+40% recording reliability', 'Offline-first', 'Real-time validation'],
    tags: ['Offline storage', 'Client-side validation', 'Sentry', 'TypeScript'],
  },
  {
    id: 'risk-platform',
    title: 'Financial Risk Management',
    kind: 'Enterprise internal tool',
    overview:
      'An internal tool for financial risk teams: guided forms for submitting requests, editable tables that stop two people changing the same row at once, and access tailored to each person\'s role.',
    technical:
      'React and TypeScript across 4 agile teams: dynamic tables with inline editing and row locking, multi-step request wizards, and RBAC.',
    metrics: ['500+ internal users', '4 agile teams', 'RBAC'],
    tags: ['React', 'TypeScript', 'RBAC', 'Data tables', 'Wizards'],
  },
  {
    id: 'support-tools',
    title: 'Support & Admin Tools',
    kind: 'Customer support tooling',
    overview:
      'Tools that help support teams resolve issues faster: an in-app automated refund feature and a live chat for working together in real time.',
    technical:
      'Automated refund module and real-time collaborative chat, built as in-app support and admin tooling.',
    metrics: ['-25% ticket resolution time', 'Real-time collaboration'],
    tags: ['React', 'WebSockets', 'REST APIs'],
  },
  {
    id: 'video-calling',
    title: 'Video Calling App',
    kind: 'Personal project',
    overview:
      'A video calling app I built that runs in the browser, with video and audio arriving in under a tenth of a second.',
    technical:
      'Preact, HTM and WebRTC, with tuned peer-to-peer data channels and bundle splitting for sub-100ms latency.',
    metrics: ['Sub-100ms streaming latency', 'Peer-to-peer'],
    tags: ['Preact', 'HTM', 'WebRTC'],
    href: 'https://github.com/chandra-pratap-singh/video-calling-app',
  },
];

export const skills = [
  { group: 'Frameworks & Languages', items: ['React', 'TypeScript', 'Next.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / SASS'] },
  { group: 'State & Data', items: ['Redux Toolkit', 'TanStack Query', 'React Hook Form', 'REST APIs', 'WebSockets'] },
  { group: 'Performance & UI', items: ['Core Web Vitals', 'WCAG Accessibility', 'Design Systems', 'Figma', 'Material-UI', 'Base UI'] },
  { group: 'Testing & Tooling', items: ['React Testing Library', 'Jest', 'Cypress', 'Storybook', 'Sentry', 'Zod', 'Vite', 'Webpack', 'Git', 'CI/CD'] },
  { group: 'Backend & Platform', items: ['Node.js', 'Express.js', 'Firebase', 'Capacitor'] },
];

export const achievements = [
  { title: 'Star Performer', when: 'Q4 2024', org: 'EPAM Systems' },
  { title: 'Quarter Hero', when: 'Q3 2023', org: 'EPAM Systems' },
  { title: 'Quarter Hero', when: 'Q2 2022', org: 'EPAM Systems' },
];

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'UEM Kolkata',
  period: '2015 — 2019',
  gpa: '8.5 / 10',
};

export const navItems = [
  { id: 'impact', label: 'Impact' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'lab', label: 'UI Lab' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
