import Image from 'next/image'
import {
  ArrowUpRight, BookOpen, Braces, ChevronRight, Code2,
  FolderOpen, Github, Layers3, Linkedin, Mail, MapPin, Terminal, Users, Wrench,
} from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'
import nextConfig from '../../next.config'

const github = 'https://github.com/Wisdom-Kayode'
const linkedin = 'https://www.linkedin.com/in/wisdom-femi-kayode-57bbb1380/'
const medium = 'https://medium.com/@wisdomfemikayode'
const email = 'mailto:wisewisdom832@gmail.com'
const asset = (name: string) => `${nextConfig.basePath}/images/${name}`

const projects = [
  {
    title: 'GAME-BOI', category: 'Competitive gaming',
    status: 'Functional testing complete. Payments and escrow testing in progress.',
    image: { file: 'game-boi-dashboard.png', alt: 'GAME-BOI dashboard concept showing eFootball tournaments, recent matches, and leaderboards' },
    highlights: ['Find eFootball tournaments and challenge other players one-on-one', 'Manage fixtures and verify results. Mobile-money payments and escrow are still being tested.'],
    description: 'A competitive eFootball platform for Sierra Leone that brings tournaments, one-on-one challenges, and match results into one place.',
    tools: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Git', 'GitHub'],
  },
  {
    title: 'PERMIT', category: 'Developer tooling',
    status: 'Core implementation complete. End-to-end testing and deployment pending.',
    image: { file: 'permit-and-java-showcase.png', alt: 'Combined showcase featuring PERMIT’s mobile approval prompt and desktop command queue', variant: 'cropped' },
    highlights: ['Approve or deny Antigravity command requests from a phone using push notifications', 'Pair a trusted device with a QR code and use token-based authentication and expiring requests'],
    description: 'A mobile-first progressive web app for remotely approving or denying potentially risky terminal commands initiated by Antigravity.',
    tools: ['Next.js', 'JavaScript', 'Upstash Redis', 'Vercel', 'Web Push API', 'PWA'],
  },
  {
    title: 'Student Performance & Scholarship Eligibility System', category: 'Java console application',
    status: 'Completed',
    image: { file: 'student-performance-showcase.png', alt: 'Java showcase with sample terminal output for grades, academic standing, and scholarship eligibility' },
    highlights: ['Calculate total and average scores and identify the highest and lowest grades', 'Use conditional logic to determine grades, academic standing, and scholarship eligibility'],
    description: 'A Java learning project that evaluates course scores and reports academic standing and scholarship eligibility.',
    tools: ['Java', 'Eclipse IDE', 'Git', 'GitHub'],
  },
  {
    title: 'LOAM', category: 'Creator workflow',
    image: { file: 'loam-icon-light.svg', alt: 'LOAM logo', width: 1024, height: 1024, variant: 'logo' },
    highlights: ['Capture ideas as they come up', 'Plan videos and track publishing progress'],
    description: 'A work-in-progress app for creators to capture ideas, plan videos, and keep track of what they publish.',
    tools: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'MeLens', category: 'Digital footprint',
    image: { file: 'melens-dashboard.png', alt: 'MeLens dashboard concept with footprint scores, platform comparisons, and analysis history' },
    highlights: ['Review public profile signals with the account owner’s consent', 'Summarize how a profile may come across to someone reviewing an application'],
    description: 'A self-audit tool that helps people understand the impression their public profiles might make when applying for jobs or scholarships.',
    tools: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'TreeventX', category: 'Event management',
    image: { file: 'treeventx-waitlist.png', alt: 'TreeventX waitlist page with an early-access sign-up form', width: 1309, height: 680 },
    highlights: ['Publish and promote events', 'Issue tickets with QR codes'],
    description: 'An event platform for Sierra Leone with tools to publish events, issue QR-code tickets, and promote upcoming gatherings.',
    tools: ['Next.js', 'TypeScript'],
  },
  {
    title: 'Personal portfolio', category: 'Open source',
    image: { file: 'avatar-about.png', alt: 'Illustrated portrait of Wisdom in a green sweater', width: 1254, height: 1254, variant: 'avatar' },
    highlights: ['Browse software, community work, and writing from one page', 'Export static pages for GitHub Pages and save the visitor’s theme preference locally'],
    description: 'The site you’re on now. A statically exported portfolio for my engineering, community work, and writing.',
    tools: ['Next.js', 'TypeScript', 'GitHub Pages'],
    href: `${github}/Portfolio-website`,
  },
]

const toolbox = [
  { label: 'Languages & markup', tools: [['typescript', 'TypeScript'], ['javascript', 'JavaScript'], ['java', 'Java'], ['html5', 'HTML'], ['css3', 'CSS']] },
  { label: 'Frameworks & data', tools: [['react', 'React'], ['nextjs', 'Next.js'], ['tailwindcss', 'Tailwind CSS'], ['nodejs', 'Node.js'], ['mongodb', 'MongoDB'], ['supabase', 'Supabase'], ['postgresql', 'PostgreSQL'], ['redis', 'Redis']] },
  { label: 'Build & developer tools', tools: [['vitejs', 'Vite'], ['eclipse', 'Eclipse IDE'], ['git', 'Git'], ['github', 'GitHub'], ['githubactions', 'GitHub Actions'], ['vercel', 'Vercel']] },
]

const community = [
  {
    title: 'Question Bank', role: 'Founder & lead developer',
    image: { file: 'question-bank-logo.svg', width: 953, height: 912 },
    description: 'Peer mentorship and academic support that help first-year students understand difficult courses and settle into university.',
    detail: '200+ students · 50+ mentors',
  },
  {
    title: 'Tech Inspire SL', role: 'Program Coordinator',
    image: { file: 'tech-inspire-sl.jpg', width: 640, height: 640 },
    description: 'School outreach, computer classes, and workshops that introduce secondary-school students in Sierra Leone to technology.',
    detail: 'Nearly 1,000 students reached',
    href: 'https://www.linkedin.com/company/tech-inspire-sl/',
  },
  {
    title: 'Code & Coffee', role: 'Community organizer',
    image: { file: 'coffee-and-code.png', width: 1573, height: 1000 },
    description: 'A meetup where developers share what they’re learning, find teammates, and turn ideas into projects.',
    detail: 'Peer learning & collaboration',
  },
  {
    title: 'Digital Public Goods', role: 'Advocate & workshop facilitator',
    image: { file: 'digital-public-goods.jpg', width: 588, height: 393 },
    description: 'University workshops on open source and how accessible digital infrastructure can serve local needs.',
    detail: 'University partnerships',
  },
]

const articles = [
  { title: 'Why Can’t I Have Both?', topic: 'On work and life', href: `${medium}/why-cant-i-have-both` },
  { title: 'Ideas Are Not Rare. Implementation Is.', topic: 'On turning ideas into work', href: `${medium}/ideas-are-not-rare-implementation-is` },
]

const channels = [
  { label: 'LinkedIn', action: 'Connect', href: linkedin, icon: Linkedin },
  { label: 'GitHub', action: 'Repositories', href: `${github}?tab=repositories`, icon: Github },
  { label: 'Email', action: 'Contact', href: email, icon: Mail },
]

function Skyline() {
  return <div className="skyline" aria-hidden="true"><span className="stars" /><span className="moon" /><span className="ridge" /><span className="city" /></div>
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="Wisdom Kayode home"><Terminal size={19} /><span>Wisdom Kayode</span></a>
          <nav aria-label="Main navigation">
            <a href="#top"><Layers3 size={16} /> Overview</a>
            <a href="#work"><Code2 size={16} /> Engineering</a>
            <a href="#community"><Users size={16} /> Community</a>
            <a href="#writing"><BookOpen size={16} /> Writing</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <div className="shell profile-layout" id="top">
        <aside className="profile" aria-labelledby="profile-name">
          <div className="profile-portrait">
            <Image src={asset('avatar-about.png')} alt="Illustrated portrait of Wisdom in a green sweater" width={1254} height={1254} priority />
            <span className="portrait-mark" aria-hidden="true"><Terminal size={19} /></span>
          </div>
          <div className="profile-copy">
            <h1 id="profile-name">Wisdom Femi Kayode</h1>
            <a className="handle" href={github}>@Wisdom-Kayode</a>
            <p className="profile-role">Software engineer & community builder</p>
            <a className="profile-action" href={email}><Mail size={16} /> Get in touch</a>
            <ul className="profile-links">
              <li><MapPin size={17} /> Sierra Leone</li>
              <li><Github size={17} /><a href={github}>GitHub profile</a></li>
              <li><Linkedin size={17} /><a href={linkedin}>LinkedIn profile</a></li>
              <li><BookOpen size={17} /><a href={medium}>Writing on Medium</a></li>
            </ul>
          </div>
        </aside>

        <main className="overview" id="main">
          <section aria-labelledby="banner-name">
            <div className="overview-label"><FolderOpen size={16} /> Portfolio overview</div>
            <div className="banner">
              <Skyline />
              <div className="banner-copy">
                <h2 id="banner-name">Wisdom Femi Kayode</h2>
                <p>Software engineer & community builder</p>
                <div className="banner-topics"><Code2 size={15} /> Web development <span /> <Users size={15} /> Student mentorship</div>
              </div>
              <Image className="banner-portrait" src={asset('avatar-banner.png')} alt="Illustrated portrait of Wisdom at his laptop" width={1254} height={1254} priority />
            </div>
            <div className="intro-badges" aria-label="Profile at a glance">
              <span><small>Studies</small><b>Computer science</b></span>
              <span><small>Builds</small><b>Web products</b></span>
              <span><small>Community</small><b>Tech education</b></span>
            </div>
            <div className="intro-badges channels" aria-label="Contact and social links">
              {channels.map(({ label, action, href, icon: Icon }) => (
                <a key={label} href={href}><small><Icon size={15} /> {label}</small><b>{action}</b></a>
              ))}
            </div>
          </section>

          <section className="overview-section about" id="about" aria-labelledby="about-title">
            <h2 id="about-title"><Braces aria-hidden="true" /> About me</h2>
            <p>I study computer science and build web products. A lot of my ideas start with something I’ve seen students or local communities in Sierra Leone struggle with.</p>
            <p>I also spent a school year in Texas through the Kennedy-Lugar YES exchange program, where I shared Sierra Leonean culture and learned alongside students from a different school system.</p>
          </section>

          <section className="overview-section" id="toolbox" aria-labelledby="stack-title">
            <h2 id="stack-title"><Wrench aria-hidden="true" /> Tech stack</h2>
            <div className="toolbox">
              {toolbox.map(({ label, tools }) => (
                <section className="tool-group" key={label}>
                  <h3>{label}</h3>
                  <ul aria-label={label}>
                    {tools.map(([slug, tool]) => (
                      <li key={tool}>
                        <span className="tool-icon"><Image src={asset(`tech/${slug}.svg`)} alt="" width={25} height={25} /></span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <section className="tool-group">
                <h3>Technical foundations</h3>
                <ul className="foundation-tags">
                  <li>Responsive interfaces</li>
                  <li>Component-based development</li>
                  <li>Static deployment</li>
                </ul>
              </section>
            </div>
          </section>

          <section className="overview-section" id="work" aria-labelledby="engineering-title">
            <div className="section-heading">
              <h2 id="engineering-title"><FolderOpen aria-hidden="true" /> Featured software projects</h2>
              <a className="text-link" href={`${github}?tab=repositories`}>More on GitHub <ArrowUpRight size={15} /></a>
            </div>
            <div className="project-grid">
              {projects.map(({ title, category, description, tools, href, image, status }) => (
                <article key={title} className="project-card">
                  <a className={`project-preview${image.variant ? ` project-preview-${image.variant}` : ''}`} href={asset(image.file)} aria-label={`View full-size ${title} artwork`}>
                    <Image src={asset(image.file)} alt={image.alt} width={image.width ?? 1672} height={image.height ?? 941} />
                    <span className="preview-action" aria-hidden="true"><ArrowUpRight size={16} /></span>
                  </a>
                  <div className="project-body">
                    <h3>{title}</h3>
                    <p className="category">{category}</p>
                    <p>{description}</p>
                    {status && <p className="project-status">{status}</p>}
                    <ul className="tags" aria-label={`Technologies used for ${title}`}>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                    {href && <a className="text-link" href={href}>View source <ArrowUpRight size={15} /></a>}
                  </div>
                </article>
              ))}
            </div>
            <div className="project-details">
              {projects.map(({ title, highlights }) => (
                <details key={title}>
                  <summary><ChevronRight size={16} aria-hidden="true" /> <strong>{title}</strong><span>Technical highlights</span></summary>
                  <ul>{highlights.map(item => <li key={item}>{item}</li>)}</ul>
                </details>
              ))}
            </div>
          </section>

          <section className="overview-section" id="community" aria-labelledby="community-title">
            <h2 id="community-title"><Users aria-hidden="true" /> Community work</h2>
            <div className="community-grid">
              {community.map(({ title, role, image, description, detail, href }) => (
                <article className="community-card" key={title}>
                  <span className="community-logo">
                    <Image src={asset(image.file)} alt="" width={image.width} height={image.height} sizes="60px" />
                  </span>
                  <div>
                    <h3>{href ? <a href={href}>{title} <ArrowUpRight size={15} /></a> : title}</h3>
                    <p className="category">{role}</p>
                    <p>{description}</p>
                    <strong className="community-detail">{detail}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="overview-section" id="writing" aria-labelledby="writing-title">
            <div className="section-heading">
              <h2 id="writing-title"><BookOpen aria-hidden="true" /> Writing</h2>
              <a className="text-link" href={medium}>More on Medium <ArrowUpRight size={15} /></a>
            </div>
            {articles.map(({ title, topic, href }) => (
              <a className="article-link" key={href} href={href}><span><strong>{title}</strong><small>{topic}</small></span><ArrowUpRight size={18} /></a>
            ))}
          </section>
        </main>
      </div>
    </>
  )
}
