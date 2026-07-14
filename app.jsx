const { useEffect, useState } = React;

const navItems = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" }
];

const highlights = [
  "Embedded Systems Intern",
  "Research Publication",
  "Web + Hardware Builder"
];

const stack = [
  "Java", "Python", "C", "C++", "ReactJS", "JavaScript", "HTML", "CSS",
  "Firebase", "PostgreSQL", "Supabase", "REST API", "Git", "GitHub", "Linux",
  "Pixhawk 2.4.8", "Raspberry Pi 4", "PX4 SITL", "Gazebo", "Arduino", "NodeMCU", "UI/UX Design"
];

const strengths = [
  {
    title: "Web Development",
    copy: "Responsive interfaces, clean UI thinking, and database-backed applications with a practical product mindset."
  },
  {
    title: "Embedded Systems",
    copy: "Circuit-level understanding, hardware-software integration, and debugging for real-world engineering systems."
  },
  {
    title: "Programming Foundations",
    copy: "Strong fundamentals across Java, Python, C, C++, data structures, and object-oriented problem solving."
  },
  {
    title: "Research and Communication",
    copy: "Technical writing, conference publication, public speaking, and collaborative execution in teams."
  }
];

const projects = [
  {
    tag: "ReactJS | Firebase | PostgreSQL | Python",
    title: "AgriConnect",
    copy: "A web platform connecting farmers and consumers directly to increase transparency and reduce middleman dependency.",
    detail: "Focused on UI implementation, debugging, and real-time functionality through Supabase integration.",
    link: "https://github.com/Devibala-codes/Agri_connect"
  },
  {
    tag: "IFSP 2025 | Drone Systems Research",
    title: "Adaptive Modular Drone for Parcel Transport",
    copy: "A reconfigurable drone architecture using Pixhawk 2.4.8, Raspberry Pi 4, and modular BLDC propulsion units.",
    detail: "Designed and simulated the control architecture with PX4 SITL and Gazebo before hardware implementation."
  },
  {
    tag: "C Programming",
    title: "SparkRace",
    copy: "A C-based console reflex racing game that turns programming fundamentals into a compact interactive build.",
    detail: "Built around timing, interaction, and simple but engaging game logic.",
    link: "https://github.com/Devibala-codes/SparkRace"
  }
];

const achievements = [
  "1st Runner-up at Lithos 2K26 Hackathon among 1335 registrations.",
  "Co-authored an IEEE conference paper on adaptive modular quadrotor simulation methodology in 2026.",
  "Received AFW merit scholarship support across the engineering program.",
  "Completed certifications in machine learning, cybersecurity, VHDL, and programming fundamentals."
];

const activityCards = [
  {
    title: "Volunteer Educator",
    copy: "Mentored Grade 10 students for state-level competitive exams through Talent Quest for India."
  },
  {
    title: "Student Communities",
    copy: "IEEE Student Member, Saarang Student Ambassador, and NSS contributor with 80+ hours of service."
  },
  {
    title: "Workshops and Exploration",
    copy: "Hands-on exposure to IoT, Arduino, NodeMCU, AR/VR, digital control, ML tools, and AI applications."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="page-shell">
      <header className="hero">
        <div className="hero-glow hero-glow-left"></div>
        <div className="hero-glow hero-glow-right"></div>

        <nav className="topbar">
          <a className="brand" href="#home" onClick={closeMenu}>Devibala S</a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
          </div>
        </nav>

        <section className="hero-layout reveal" id="home">
          <div className="hero-copy">
            <p className="eyebrow">ENGINEERING PORTFOLIO</p>
            <h1>
              Building ambitious ideas across <span>software, embedded systems, and research.</span>
            </h1>
            <p className="hero-text">
              I am Devibala S, an Electrical and Electronics Engineering student at SSN College of Engineering.
              I enjoy building products that balance technical depth, clean user experience, and practical impact.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">See My Work</a>
              <a className="button button-secondary" href="assets/devibala-resume.pdf" target="_blank" rel="noreferrer">
                View Resume
              </a>
            </div>

            <div className="hero-strip">
              {highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="hero-stats">
              <StatCard value="8.16" label="Current CGPA" />
              <StatCard value="80+" label="NSS Service Hours" />
              <StatCard value="2026" label="IEEE Publication" />
            </div>
          </div>

          <aside className="hero-panel">
            <div className="portrait-frame">
              <img src="assets/devibala-photo.jpeg" alt="Portrait of Devibala S" className="profile-photo" />
            </div>

            <div className="info-card">
              <p className="info-label">Quick Snapshot</p>
              <ul className="snapshot-list">
                <li><strong>Location</strong><span>Chennai, Tamil Nadu</span></li>
                <li><strong>Current Focus</strong><span>Embedded systems, UI work, and research-driven engineering</span></li>
                <li><strong>Experience</strong><span>Embedded Systems Intern at Coptercode</span></li>
                <li><strong>Open To</strong><span>Internships, research, and collaborations</span></li>
              </ul>
            </div>
          </aside>
        </section>
      </header>

      <main>
        <Section
          id="about"
          eyebrow="ABOUT"
          title="Turning technical curiosity into useful, real-world systems."
        >
          <div className="about-grid reveal">
            <article className="glass-card emphasis-card">
              <p>
                My interests sit at the intersection of electronics, software, and product usability.
                I like taking complex engineering ideas and shaping them into systems that feel clear, useful, and grounded in purpose.
              </p>
            </article>
            <article className="glass-card">
              <p>
                From agricultural platforms to modular drone research and embedded communication systems,
                I enjoy work that combines problem solving, implementation, and meaningful outcomes.
              </p>
            </article>
          </div>
        </Section>

        <Section
          id="stack"
          eyebrow="STACK"
          title="A blend of web, core programming, and embedded tools."
        >
          <div className="chip-grid reveal">
            {stack.map((item) => (
              <span key={item} className="chip">{item}</span>
            ))}
          </div>
        </Section>

        <Section
          id="experience"
          eyebrow="EXPERIENCE"
          title="Hands-on engineering work shaped by implementation and debugging."
        >
          <div className="timeline reveal">
            <article className="timeline-card">
              <div className="timeline-top">
                <span className="timeline-date">June 2025</span>
                <span className="timeline-badge">Internship</span>
              </div>
              <h3>Embedded Systems Intern at Coptercode</h3>
              <p>
                Designed microcontroller-based embedded circuits and integrated satellite communication boards
                for reliable data acquisition and transmission.
              </p>
              <p>
                Developed, debugged, and optimized software for control systems, automation, and hardware interfaces
                while working through real engineering constraints in a team environment.
              </p>
            </article>
          </div>
        </Section>

        <Section
          id="skills"
          eyebrow="SKILLS"
          title="Strengths I bring into collaborative and technical environments."
        >
          <div className="skills-grid reveal">
            {strengths.map((item) => (
              <article key={item.title} className="skill-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          eyebrow="PROJECTS"
          title="Selected work across products, research, and creative coding."
        >
          <div className="project-grid reveal">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <p className="card-tag">{project.tag}</p>
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
                <p>{project.detail}</p>
                {project.link ? (
                  <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                    Open Repository
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <section className="showcase-row reveal">
          <article className="showcase-card education-card" id="education">
            <p className="eyebrow">EDUCATION</p>
            <h2>SSN College of Engineering</h2>
            <p>B.E. in Electrical and Electronics Engineering</p>
            <p>August 2023 - Present</p>
            <p><strong>CGPA:</strong> 8.16</p>
          </article>

          <article className="showcase-card publication-card">
            <p className="eyebrow">PUBLICATION</p>
            <h2>IEEE Conference Paper</h2>
            <p>
              Co-author of a paper on simulation methodology for an adaptive modular quadrotor,
              presented at the ICNWC IEEE Conference in 2026.
            </p>
          </article>
        </section>

        <Section
          id="achievements"
          eyebrow="ACHIEVEMENTS"
          title="Milestones that reflect consistency, range, and growth."
        >
          <div className="achievement-grid reveal">
            {achievements.map((item) => (
              <article key={item} className="achievement-card">
                <span className="achievement-dot"></span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="activities"
          eyebrow="ACTIVITIES"
          title="Learning beyond the classroom through service and exploration."
        >
          <div className="activity-grid reveal">
            {activityCards.map((item) => (
              <article key={item.title} className="activity-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="contact"
          eyebrow="CONTACT"
          title="Let's connect for internships, research, and meaningful builds."
        >
          <div className="contact-panel reveal">
            <div className="contact-copy-block">
              <p>
                I enjoy working on ideas that combine engineering depth with useful outcomes.
                If you have an internship, project, research opportunity, or just want to connect, I would love to hear from you.
              </p>
              <div className="contact-lines">
                <p><strong>Email</strong> <a className="text-link" href="mailto:devibala2310917@ssn.edu.in">devibala2310917@ssn.edu.in</a></p>
                <p><strong>Phone</strong> <a className="text-link" href="tel:+917338901295">+91 73389 01295</a></p>
                <p><strong>Location</strong> Chennai, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="social-grid">
              <a href="https://www.linkedin.com/in/devibalas" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/Devibala-codes" target="_blank" rel="noreferrer">GitHub</a>
              <a href="mailto:devibala2310917@ssn.edu.in">Email</a>
              <a href="assets/devibala-resume.pdf" target="_blank" rel="noreferrer">Resume</a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer reveal">
        <p>(c) {new Date().getFullYear()} Devibala S. Crafted with React.</p>
      </footer>
    </div>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
