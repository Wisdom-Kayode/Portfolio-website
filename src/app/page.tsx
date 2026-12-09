import Image from 'next/image'
import {
  ArrowUpRight, BookOpen, ChevronRight, Github, Linkedin, Mail, MapPin,
} from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'
import ContactAvatar from '@/components/ContactAvatar'
import nextConfig from '../../next.config'

const github = 'https://github.com/Wisdom-Kayode'
const linkedin = 'https://www.linkedin.com/in/wisdom-femi-kayode-57bbb1380/'
const medium = 'https://medium.com/@wisdomfemikayode'
const email = 'mailto:wisewisdom832@gmail.com'
const asset = (name: string) => `${nextConfig.basePath}/images/${name}`

const projects = [
  {
    title: 'GAME-BOI', category: 'Competitive gaming', role: 'Co-founder',
    status: 'Functional testing complete. Payments and escrow testing in progress.',
    image: { file: 'game-boi-dashboard.png', label: 'Dashboard concept', alt: 'GAME-BOI dashboard concept with eFootball tournaments, results, and leaderboards' },
    highlights: ['Players can browse tournaments and send one-on-one challenges.', 'Match organizers can manage fixtures and verify results.'],
    description: 'I co-founded GAME-BOI so eFootball players in Sierra Leone could find opponents and enter organized tournaments.',
    tools: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Git', 'GitHub'],
  },
  {
    title: 'PERMIT', category: 'Developer tooling',
    status: 'Core implementation complete. End-to-end testing and deployment pending.',
    image: { file: 'permit-and-java-showcase.png', label: 'Illustrated project overview', alt: 'PERMIT phone approval prompt and desktop command queue', variant: 'permit' },
    highlights: ['Approve or deny Antigravity command requests from a phone using push notifications', 'Pair a trusted device with a QR code and use token-based authentication and expiring requests'],
    description: 'PERMIT sends a request to my phone when Antigravity wants to run a potentially risky terminal command. I can approve or deny it before it runs.',
    tools: ['Next.js', 'JavaScript', 'Upstash Redis', 'Vercel', 'Web Push API', 'PWA'],
  },
  {
    title: 'Student Performance & Scholarship Eligibility System', category: 'Java console application',
    status: 'Completed',
    image: { file: 'student-performance-showcase.png', label: 'Showcase with sample output', alt: 'Java console project showcase illustrating grade and scholarship calculations' },
    highlights: ['Calculate total and average scores and identify the highest and lowest grades', 'Use conditional logic to determine grades, academic standing, and scholarship eligibility'],
    description: 'I built this console app while learning Java. It takes course scores and reports where a student stands and whether they qualify for a scholarship.',
    tools: ['Java', 'Eclipse IDE', 'Git', 'GitHub'],
  },
  {
    title: 'LOAM', category: 'Creator workflow',
    image: { file: 'loam-icon-light.svg', label: 'LOAM logo', alt: 'LOAM logo', width: 1024, height: 1024, variant: 'logo' },
    highlights: ['Capture ideas as they come up', 'Plan videos and track publishing progress'],
    status: 'In development',
    description: 'I’m building LOAM for video creators who want to keep their ideas and publishing plans in one place.',
    tools: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'MeLens', category: 'Digital footprint',
    image: { file: 'melens-dashboard.png', label: 'Dashboard concept', alt: 'MeLens dashboard concept with example scores and platform comparisons' },
    highlights: ['Review public profile signals with the account owner’s consent', 'Summarize how a profile may come across to someone reviewing an application'],
    description: 'MeLens helps people review their public social profiles before applying for a job or scholarship.',
    tools: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'TreeventX', category: 'Event management', role: 'Executive & Engineer',
    image: { file: 'treeventx-waitlist.png', label: 'Waitlist screenshot', alt: 'TreeventX waitlist page with an early-access sign-up form', width: 1309, height: 680 },
    highlights: ['Publish and promote events', 'Issue tickets with QR codes'],
    description: 'At TreeventX, I work on a platform where event organizers in Sierra Leone can publish events and issue QR-code tickets.',
    tools: ['Next.js', 'TypeScript'],
    href: 'https://treeventx.vercel.app/',
    linkLabel: 'Visit TreeventX',
  },
  {
    title: 'Personal portfolio', category: 'Open source',
    image: { file: 'avatar-about.png', label: 'Portfolio illustration', alt: 'Illustrated portrait of Wisdom in a green sweater', width: 1254, height: 1254, variant: 'avatar' },
    highlights: ['Browse software, community work, and writing from one page', 'Export static pages for GitHub Pages and save the visitor’s theme preference locally'],
    description: 'I use this site to document what I build and the community work I’m part of. The source is public.',
    tools: ['Next.js', 'TypeScript', 'Vercel'],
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
    description: 'Tech Inspire SL introduces secondary-school students in Sierra Leone to technology through school outreach, computer classes, and workshops.',
    detail: 'The team has reached nearly 1,000 students.',
    href: 'https://www.linkedin.com/company/tech-inspire-sl/',
  },
  {
    title: 'Code & Coffee', role: 'Community organizer',
    image: { file: 'coffee-and-code.png', width: 1573, height: 1000 },
    description: 'A meetup where developers share what they’re learning, find teammates, and turn ideas into projects.',
  },
  {
    title: 'Digital Public Goods', role: 'Advocate & workshop facilitator',
    image: { file: 'digital-public-goods.jpg', width: 588, height: 393 },
    description: 'University workshops on open source and how accessible digital infrastructure can serve local needs.',
  },
]

const articles = [
  { title: 'Why Can’t I Have Both?', topic: 'On work and life', href: `${medium}/why-cant-i-have-both` },
  { title: 'Ideas Are Not Rare. Implementation Is.', topic: 'On turning ideas into work', href: `${medium}/ideas-are-not-rare-implementation-is` },
]

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="Wisdom Kayode home">Wisdom Kayode</a>
          <nav aria-label="Main navigation">
            <a href="#top">About</a>
            <a href="#work">Engineering</a>
            <a href="#community">Community</a>
            <a href="#writing">Writing</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <div className="shell profile-layout" id="top">
        <aside className="profile" aria-labelledby="profile-name">
          <div className="profile-portrait">
            <Image src={asset('avatar-about.png')} alt="Illustrated portrait of Wisdom in a green sweater" width={1254} height={1254} priority />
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
          <section className="portfolio-banner" aria-labelledby="portfolio-title">
            <div className="banner-copy">
              <p className="banner-location"><MapPin size={15} aria-hidden="true" /> Sierra Leone</p>
              <h2 id="portfolio-title">I build software and help students find their footing in tech.</h2>
              <div className="banner-links">
                <a href="#work">Browse my projects</a>
                <a href="#community">Community work</a>
              </div>
            </div>
            <Image className="banner-portrait" src={asset('avatar-banner.png')} alt="Illustrated portrait of Wisdom at his laptop" width={1254} height={1254} priority />
          </section>

          <section className="overview-section about" id="about" aria-labelledby="about-title">
            <h2 id="about-title">About me</h2>
            <p>I co-founded GAME-BOI to give eFootball players in Sierra Leone a place to compete. At TreeventX, I’m an executive and engineer building software for local event organizers.</p>
            <p>I started Question Bank to help first-year students get support with tough courses. I’m also the Program Coordinator at Tech Inspire SL. Our team introduces secondary-school students to technology through school outreach and hands-on learning.</p>
            <p>I study computer science and spent a school year in Texas through the Kennedy-Lugar YES exchange program, where I shared Sierra Leonean culture and experienced a different school system.</p>
          </section>

          <section className="overview-section" id="toolbox" aria-labelledby="stack-title">
            <h2 id="stack-title">Tools I use</h2>
            <div className="toolbox">
              {toolbox.map(({ label, tools }) => (
                <section className="tool-group" key={label}>
                  <h3>{label}</h3>
                  <ul aria-label={label}>
                    {tools.map(([slug, tool]) => (
                      <li key={tool}>
                        <span className="tool-icon"><Image src={asset(`tech/${slug}.svg`)} alt="" width={21} height={21} /></span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section className="overview-section" id="work" aria-labelledby="engineering-title" tabIndex={-1}>
            <div className="section-heading">
              <h2 id="engineering-title">Software projects</h2>
              <a className="text-link" href={`${github}?tab=repositories`}>More on GitHub <ArrowUpRight size={15} /></a>
            </div>
            <div className="project-list">
              {projects.map(({ title, role, category, description, tools, href, linkLabel, image, status, highlights }) => (
                <article key={title} className="project-entry">
                  <figure className="project-figure">
                    <a className={`project-preview${image.variant ? ` project-preview-${image.variant}` : ''}`} href={asset(image.file)} aria-label={`View full-size ${title} ${image.label.toLowerCase()}`}>
                      <Image src={asset(image.file)} alt={image.alt} width={image.width ?? 1672} height={image.height ?? 941} />
                      <span className="preview-expand" aria-hidden="true"><ArrowUpRight size={15} /></span>
                    </a>
                    <figcaption>{image.label}</figcaption>
                  </figure>
                  <div className="project-body">
                    <h3>{title}</h3>
                    <p className="category">{role ? <><strong>{role}</strong> <span aria-hidden="true">/</span> </> : null}{category}</p>
                    <p>{description}</p>
                    {status && <p className="project-status">{status}</p>}
                    <ul className="tags" aria-label={`Technologies used for ${title}`}>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                    {href && <div className="project-links"><a className="text-link" href={href}>{linkLabel ?? 'View source'} <ArrowUpRight size={15} /></a></div>}
                    <details>
                      <summary><ChevronRight size={16} aria-hidden="true" /> Technical details <span className="sr-only">for {title}</span></summary>
                      <ul>{highlights.map(item => <li key={item}>{item}</li>)}</ul>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="overview-section" id="community" aria-labelledby="community-title" tabIndex={-1}>
            <h2 id="community-title">Community work</h2>
            <div className="community-list">
              {community.map(({ title, role, image, description, detail, href }) => (
                <article className="community-card" key={title}>
                  <span className="community-logo">
                    <Image src={asset(image.file)} alt="" width={image.width} height={image.height} sizes="60px" />
                  </span>
                  <div>
                    <h3>{href ? <a href={href}>{title} <ArrowUpRight size={15} /></a> : title}</h3>
                    <p className="category">{role}</p>
                    <p>{description}</p>
                    {detail && <strong className="community-detail">{detail}</strong>}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="overview-section" id="writing" aria-labelledby="writing-title" tabIndex={-1}>
            <div className="section-heading">
              <h2 id="writing-title">Writing</h2>
              <a className="text-link" href={medium}>More on Medium <ArrowUpRight size={15} /></a>
            </div>
            {articles.map(({ title, topic, href }) => (
              <a className="article-link" key={href} href={href}><span><strong>{title}</strong><small>{topic}</small></span><ArrowUpRight size={18} /></a>
            ))}
          </section>
        </main>
      </div>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <p><strong>Made with coffee and a Spotify queue longer than the commit history.</strong><br />I kept breaking it and putting it back together. At least the music was good.</p>
          <a className="text-link" href="#top">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </footer>
      <ContactAvatar portrait={asset('avatar-about.png')} email={email} linkedin={linkedin} />
    </>
  )
}
