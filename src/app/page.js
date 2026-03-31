"use client";

import Image from "next/image";
import Contact from "./component/contact";
import Projects from "./component/projects";

const skills = [
  { icon: "devicon-bootstrap-plain colored", label: "Bootstrap" },
  { icon: "devicon-codeigniter-plain colored", label: "CodeIgniter" },
  { icon: "devicon-php-plain colored", label: "PHP" },
  { icon: "devicon-laravel-plain colored", label: "Laravel" },
  { icon: "devicon-javascript-plain colored", label: "JavaScript" },
  { icon: "devicon-react-original colored", label: "React" },
  { icon: "devicon-nextjs-plain", label: "Next.js" },
  { icon: "devicon-java-plain colored", label: "Java" },
  { icon: "devicon-azuresqldatabase-plain colored", label: "SQL" },
  { icon: "devicon-git-plain colored", label: "Git" },
];

const experiences = [
  {
    company: "PT Bank Negara Indonesia Tbk",
    logo: "/img/logo/bni.png",
    role: "System Analyst",
    period: "Jun 2024 – Sekarang",
    current: true,
    description:
      "Bertanggung jawab menganalisis kebutuhan bisnis dan merancang solusi sistem yang efisien sesuai standar industri perbankan. Fokus utama menjembatani komunikasi antara tim teknis dan pihak bisnis agar implementasi sistem berjalan optimal.",
  },
  {
    company: "PT Sekar Bumi Tbk",
    logo: "/img/logo/skb.jpeg",
    role: "Developer / IT Project Manager",
    period: "Mei 2023 – Mei 2024",
    current: false,
    description:
      "Menjadi bagian tim pengembangan sistem internal dan pengelola proyek IT strategis perusahaan. Bertanggung jawab merancang, mengembangkan, dan mengintegrasikan sistem ERP untuk efisiensi operasional dan pengambilan keputusan bisnis.",
  },
  {
    company: "PT Indocyber Global Teknologi",
    logo: "/img/logo/indocyber.jpeg",
    role: "PHP Developer",
    period: "Feb 2022 – Feb 2023",
    current: false,
    description:
      "Mengembangkan dan memelihara aplikasi internal perbankan menggunakan Laravel, serta mengoptimasi query SQL dan integrasi sistem. Mengelola API menggunakan Axway API Gateway untuk komunikasi antar sistem yang aman.",
  },
];

export default function Home() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {/* Background decorations */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />

      {/* Navbar */}
      <nav className="navbar">
        <div
          style={{
            maxWidth: 1024,
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontWeight: 800,
              fontSize: "1.1rem",
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Marvel Ch
          </span>
          <div className="nav-links" style={{ display: "flex", gap: 28 }}>
            {["About", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-link"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </nav>

      <main
        style={{
          maxWidth: 1024,
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ===== HERO ===== */}
        <section
          id="about"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            paddingTop: 80,
          }}
        >
          <div className="hero-grid">
            {/* Left — text */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="hero-badge animate-fade-up">
                <span className="status-dot" />
                Available for opportunities
              </div>
              <h1 className="hero-title animate-fade-up delay-100">
                Hi, I&apos;m{" "}
                <span className="gradient-text">Marvel Ch</span>
              </h1>
              <p
                className="hero-subtitle animate-fade-up delay-200"
                style={{ maxWidth: 480 }}
              >
                Full Stack Developer · System Analyst · Tech Enthusiast
              </p>
              <p
                className="animate-fade-up delay-300"
                style={{
                  color: "var(--text-muted)",
                  maxWidth: 480,
                  lineHeight: 1.7,
                  fontSize: "0.95rem",
                }}
              >
                I build efficient, scalable, and modern web applications using
                the latest technologies. Currently working as a{" "}
                <strong style={{ color: "var(--text)" }}>System Analyst</strong>{" "}
                at{" "}
                <strong style={{ color: "#a5b4fc" }}>
                  PT Bank Negara Indonesia
                </strong>
                .
              </p>
              <div
                className="animate-fade-up delay-400"
                style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
              >
                <a href="#projects" className="btn-primary">
                  View Projects
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/marvelch/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <i
                    className="devicon-linkedin-plain"
                    style={{ fontSize: "1rem", color: "#a5b4fc" }}
                  />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right — photo */}
            <div
              className="profile-wrapper animate-fade-in delay-300"
              style={{ display: "flex", justifyContent: "center" }}
            >
              <div className="profile-glow" />
              <Image
                src="/img/profile.jpg"
                alt="Marvel Ch"
                width={280}
                height={280}
                className="profile-img"
                priority
              />
            </div>
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section id="skills" className="section">
          <div style={{ marginBottom: 40 }}>
            <p className="section-label">Expertise</p>
            <h2 className="section-title">Tech Stack</h2>
            <div className="section-divider" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
              gap: 14,
            }}
          >
            {skills.map((s, i) => (
              <div key={i} className="skill-card">
                <i className={s.icon} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section id="projects" className="section">
          <div style={{ marginBottom: 40 }}>
            <p className="section-label">Work</p>
            <h2 className="section-title">Projects</h2>
            <div className="section-divider" />
          </div>
          <Projects />
        </section>

        {/* ===== EXPERIENCE ===== */}
        <section id="experience" className="section">
          <div style={{ marginBottom: 40 }}>
            <p className="section-label">Career</p>
            <h2 className="section-title">Experience</h2>
            <div className="section-divider" />
          </div>
          <div className="experience-timeline">
            {experiences.map((exp, i) => (
              <div key={i} className="exp-item">
                <div className={`exp-dot ${exp.current ? "current" : ""}`} />
                <div className="exp-card">
                  <div className="exp-header">
                    <div className="exp-company">
                      <Image
                        src={exp.logo}
                        alt={exp.company}
                        width={36}
                        height={36}
                        className="exp-company-logo"
                      />
                      <div>
                        <div className="exp-company-name">{exp.company}</div>
                        <div className="exp-role">{exp.role}</div>
                      </div>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                  <p className="exp-desc">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact" className="section">
          <div style={{ marginBottom: 40 }}>
            <p className="section-label">Let&apos;s Connect</p>
            <h2 className="section-title">Contact</h2>
            <div className="section-divider" />
            <p
              style={{
                color: "var(--text-muted)",
                marginTop: 16,
                fontSize: "0.9rem",
                maxWidth: 480,
              }}
            >
              Have a project in mind or just want to say hi? Reach out through
              any of the channels below.
            </p>
          </div>
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <footer className="footer" style={{ position: "relative", zIndex: 1 }}>
        <p>
          Crafted by{" "}
          <strong style={{ color: "var(--text)" }}>Marvel Christevan</strong> ·
          © 2024
        </p>
      </footer>

    </div>
  );
}
