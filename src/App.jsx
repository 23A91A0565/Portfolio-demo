import { useEffect, useMemo, useRef, useState } from 'react'
import { Typewriter } from 'react-simple-typewriter'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import Lenis from 'lenis'
import mediQImage from './assets/MediQ.jpeg'
import quickFixImage from './assets/QuickFix.jpeg'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaExternalLinkAlt,
  FaJava,
  FaPython,
  FaReact,
  FaDatabase,
  FaMoon,
  FaSun,
  FaBriefcase,
  FaGraduationCap,
  FaTrophy,
  FaLaptopCode,
} from 'react-icons/fa'

const profile = {
  name: 'Vankala Durga Phani Kumar',
  phone: '+91 6302725350',
  email: 'vankalarambabu5@gmail.com',
  github: 'https://github.com/23A91A0565',
  linkedin: '#',
  intro: 'B.Tech Computer Science Student',
  about:
    'I build fast, clean, and user-focused full-stack applications with strong problem-solving and engineering fundamentals.',
}

const quickHighlights = [
  'B.Tech CSE @ Aditya University (CGPA 9.40)',
  'Full Stack Developer Intern @ Technical Hub',
]

const greetings = [
  'Hello',
  'నమస్తే',
  'नमस्ते',
  'Hola',
  'Bonjour',
  'Ciao',
  'こんにちは',
  '안녕하세요',
]

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
]

const experience = {
  role: 'Full Stack Developer Intern',
  company: 'Technical Hub',
  period: 'May 2025 – Jun 2025',
  points: [
    'Developed 12 responsive web pages using HTML, CSS, Bootstrap, and JavaScript.',
    'Improved user engagement metrics by 20% during internship delivery cycles.',
    'Reduced app loading time by 1.2 seconds through React Native optimizations.',
  ],
}

const education = [
  {
    title: 'B.Tech in Computer Science and Engineering',
    school: 'Aditya University, India',
    period: 'Aug 2023 – May 2027',
    score: 'CGPA: 9.40 / 10.0',
  },
  {
    title: 'Senior Secondary (XII, MPC)',
    school: 'Viveka Junior College, Tuni',
    period: 'Jun 2021 – Mar 2023',
    score: 'CGPA: 9.85 / 10.0',
  },
]

const skills = [
  { name: 'Java', value: 90, icon: FaJava },
  { name: 'Python', value: 88, icon: FaPython },
  { name: 'React', value: 85, icon: FaReact },
  { name: 'Node.js & APIs', value: 82, icon: FaCode },
  { name: 'SQL / MySQL', value: 84, icon: FaDatabase },
  { name: 'DSA & Problem Solving', value: 92, icon: FaCode },
]

const assetBase = import.meta.env.BASE_URL

const projects = [
  {
    title: 'Quick Fix — Home Services Platform',
    period: 'Jun 2025 – Present',
    summary: 'Home services platform for booking trusted local professionals.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
    details: 'Integrated ratings, service discovery, and booking flow for smoother customer experience.',
    liveDemo: 'https://23a91a0565.github.io/QUICKFIX-PROJECT/',
    image: quickFixImage,
  },
  {
    title: 'MediQ — Appointment Booking System',
    period: 'Mar 2025 – Jun 2025',
    summary: 'Smart hospital queue and appointment booking with live slot visibility.',
    stack: ['JavaScript', 'Fetch API', 'Node.js', 'SQL'],
    details: 'Added real-time updates and specialization filters to improve scheduling speed and accuracy.',
    liveDemo: 'https://23a91a0565.github.io/MediQ-Hospital_Queue_Management-/',
    image: mediQImage,
  },
  {
    title: 'Personal Portfolio Website',
    period: 'Oct 2024 – Nov 2024',
    summary: 'Responsive personal site to showcase projects, skills, and achievements.',
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    details: 'Built with reusable sections and mobile-first layout for a polished presentation.',
    liveDemo: 'https://23a91a0565.github.io/Portfolio-demo/',
    image: `${assetBase}portfolio-cover.svg`,
  },
]

const certifications = [
  'Python Programming — Cisco, Red Hat, Infosys, HackerRank',
  'Java Development — Oracle, Infosys',
  'SQL Database — Infosys, HackerRank',
  'Operating Systems Fundamentals — Infosys, Cisco',
  'Frontend Web Development (HTML & CSS) — Infosys, Cisco',
  'JavaScript Programming — Cisco Networking Academy',
]

const codingProfiles = [
  { name: 'LeetCode', detail: '350+ solved problems', accent: 'Top practice platform', icon: FaLaptopCode, link: '#' },
  { name: 'GeeksforGeeks', detail: '200+ solved challenges', accent: 'DSA consistency', icon: FaCode, link: '#' },
  { name: 'CodeChef', detail: '1★, max rating 1198', accent: 'Contest performance', icon: FaTrophy, link: '#' },
  { name: 'Codeforces', detail: 'Max rating 755', accent: 'Speed + logic', icon: FaTrophy, link: '#' },
]

function MagneticButton({ children, className = '', ...props }) {
  const ref = useRef(null)

  const handleMove = (event) => {
    const element = ref.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    element.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`
  }

  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)'
  }

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`magnetic-btn ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [theme, setTheme] = useState('dark')
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [showIntro, setShowIntro] = useState(true)
  const [greetingIndex, setGreetingIndex] = useState(0)

  const particles = useMemo(
    () => Array.from({ length: 34 }).map((_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${6 + Math.random() * 8}s`,
      size: 2 + Math.random() * 4,
    })),
    [],
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      lerp: 0.08,
    })

    let frameId
    const raf = (time) => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const update = (event) => setMouse({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', update)
    return () => window.removeEventListener('mousemove', update)
  }, [])

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        '.hero-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
      )

      gsap.fromTo(
        '.hero-subtitle',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
      )
    })

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!showIntro) return

    const intervalId = setInterval(() => {
      setGreetingIndex((previous) => (previous + 1) % greetings.length)
    }, 220)

    const timeoutId = setTimeout(() => {
      setShowIntro(false)
    }, 2400)

    document.body.style.overflow = 'hidden'

    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
      document.body.style.overflow = ''
    }
  }, [showIntro])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="portfolio-root"
    >
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="intro-splash"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1
              key={greetings[greetingIndex]}
              className="intro-word"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {greetings[greetingIndex]}
            </motion.h1>
            <p className="intro-subline">Welcome to my portfolio</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mesh-bg" />
      <div
        className="cursor-glow"
        style={{
          left: mouse.x,
          top: mouse.y,
        }}
      />

      <div className="particles-layer" aria-hidden>
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              width: particle.size,
              height: particle.size,
            }}
          />
        ))}
      </div>

      <nav className="nav-shell">
        <h3>{profile.name}</h3>
        <div className="nav-actions">
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="mini-link">{item.label}</a>
            ))}
          </div>
          <MagneticButton onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <FaSun /> : <FaMoon />} Theme
          </MagneticButton>
        </div>
      </nav>

      <header className="hero-grid section" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">Hi, I&apos;m {profile.name}, {profile.intro}</h1>
          <h2 className="hero-subtitle">
            <Typewriter
              words={['Developer', 'Problem Solver']}
              loop={false}
              cursor
              cursorStyle="|"
              typeSpeed={75}
              deleteSpeed={45}
              delaySpeed={900}
            />
          </h2>
          <p className="lead-text">{profile.about}</p>
          <div className="hero-chip-row">
            {quickHighlights.map((item) => (
              <span key={item} className="hero-chip">{item}</span>
            ))}
          </div>
          <div className="hero-cta-row">
            <MagneticButton className="primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
            </MagneticButton>
            <a className="ghost-btn" href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub /> GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hero-photo-wrap"
        >
          <div className="hero-photo-card">
            <img src="/profile-photo.png" alt={profile.name} className="profile-photo" />
          </div>
        </motion.div>
      </header>

      <section className="section" id="about">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          About Me
        </motion.h2>
        <div className="about-split">
          <div className="glass-card">
            <p>
              Full Stack Developer Intern at Technical Hub, where I focused on frontend responsiveness, performance tuning, and production-ready component design.
            </p>
            <p>
              I combine strong Data Structures & Algorithms fundamentals with practical product development to build scalable and user-centric applications.
            </p>
          </div>
          <div className="spotlight-card">
            <h3>Current Focus</h3>
            <ul>
              <li>Full-stack web apps with modern frontend architecture</li>
              <li>API development and SQL data modeling</li>
              <li>Interview preparation and contest problem-solving</li>
            </ul>
          </div>
        </div>
        
        <div className='work_experience'>
            <p>Company Name</p>
            <div className='details'>
              <p>Role</p>
              <p>Duration</p>
            </div>
        </div>
        <div className="timeline-rail">
          {education.map((item, index) => (
            <motion.article
              key={item.school}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="timeline-step"
            >
              <div className="timeline-dot" />
              <div className="timeline-content">
                <span>{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.school}</p>
                <strong>{item.score}</strong>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <h2>Experience</h2>
        <div className="experience-band">
          <div className="experience-head">
            <FaBriefcase />
            <div>
              <h3>{experience.role}</h3>
              <p>{experience.company} • {experience.period}</p>
            </div>
          </div>
          <div className="experience-points">
            {experience.points.map((point) => (
              <article key={point} className="xp-point">{point}</article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Skills & Tech Stack
        </motion.h2>
        <div className="skills-showcase">
          <div className="skill-rings">
            {skills.map((skill) => {
              const Icon = skill.icon
              return (
                <motion.article
                  key={skill.name}
                  whileHover={{ y: -5, scale: 1.03 }}
                  className="skill-ring-card"
                  style={{ '--progress': `${skill.value}%` }}
                >
                  <div className="skill-ring">
                    <div className="skill-ring-inner">{skill.value}%</div>
                  </div>
                  <div className="skill-meta">
                    <Icon />
                    <h3>{skill.name}</h3>
                  </div>
                </motion.article>
              )
            })}
          </div>
          <aside className="tech-cloud-panel">
            <h3>Tech Cloud</h3>
            <div className="tech-cloud">
              {['Java', 'Python', 'React', 'Node.js', 'SQL', 'JavaScript', 'Bootstrap', 'Git', 'Algorithms', 'Debugging'].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="projects">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          Projects
        </motion.h2>
        <p className="projects-note">Quick view cards with consistent sizing and clear actions.</p>
        <div className="projects-bento">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              whileHover={{ y: -6 }}
              className="project-strip"
            >
              <a href={project.liveDemo} target="_blank" rel="noreferrer" className="project-thumb-link" aria-label={`${project.title} live demo`}>
                <img src={project.image} alt={project.title} className="project-thumb-image" />
              </a>
              <span>{project.period}</span>
              <h3>
                <a href={project.liveDemo} target="_blank" rel="noreferrer" className="project-title-link">
                  {project.title}
                </a>
              </h3>
              <p className="project-summary">{project.summary}</p>
              <div className="tags">
                {project.stack.map((tag) => <small key={tag}>{tag}</small>)}
              </div>
              <div className="project-actions">
                <a href={project.liveDemo} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live Demo</a>
                <button onClick={() => setActiveProject(project)}>Details</button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section" id="certifications">
        <h2>Certifications</h2>
        <div className="cert-showcase">
          <article className="cert-highlight">
            <h3>Verified Learning Path</h3>
            <p>
              Industry-oriented certifications across Python, Java, SQL, OS fundamentals, frontend, and JavaScript from Cisco, Oracle, Red Hat, Infosys, and HackerRank.
            </p>
            <div className="cert-pill-row">
              <span>Python</span>
              <span>Java</span>
              <span>SQL</span>
              <span>JavaScript</span>
            </div>
          </article>
          <div className="badge-grid">
            {certifications.map((certificate) => (
              <motion.div key={certificate} whileHover={{ y: -4 }} className="badge-item">
                {certificate}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="profiles">
        <h2>Coding Profiles</h2>
        <div className="profiles-grid">
          {codingProfiles.map((item) => {
            const Icon = item.icon
            return (
              <a key={item.name} href={item.link} className="profile-card profile-card-advanced" target="_blank" rel="noreferrer">
                <div className="profile-icon-wrap"><Icon /></div>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                <small>{item.accent}</small>
              </a>
            )
          })}
        </div>
      </section>

      <section className="section" id="contact">
        <h2>Contact</h2>
        <div className="contact-grid">
          <form className="glass-form" onSubmit={(event) => event.preventDefault()}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required />
            <MagneticButton className="primary" type="submit">Send Message</MagneticButton>
          </form>

          <aside className="contact-card">
            <a href={`mailto:${profile.email}`}><FaEnvelope /> {profile.email}</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
            <p>Phone: {profile.phone}</p>
            <p><FaGraduationCap /> Aditya University • B.Tech CSE</p>
          </aside>
        </div>
      </section>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.article
              className="modal-card"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <h3>{activeProject.title}</h3>
              <p>{activeProject.details}</p>
              <div className="project-actions">
                <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
                <a href={activeProject.liveDemo} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live Demo</a>
                <button onClick={() => setActiveProject(null)}>Close</button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default App
