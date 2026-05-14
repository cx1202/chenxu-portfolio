import { useEffect, useRef, useState, type ReactNode } from "react";
import { education, experiences, profile, projects, skills } from "./data";

function copyToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(value);
  }

  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);
  return Promise.resolve();
}

function AnimatedBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 16;
      const y = (event.clientY / window.innerHeight - 0.5) * 16;
      element.style.setProperty("--mx", `${x}px`);
      element.style.setProperty("--my", `${y}px`);
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="animated-bg" ref={ref} aria-hidden="true">
      <span className="data-line line-a" />
      <span className="data-line line-b" />
      <span className="data-line line-c" />
      <span className="scan-orbit orbit-a" />
      <span className="scan-orbit orbit-b" />
    </div>
  );
}

function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <section className="section reveal" id={id}>
      <div className="section-heading">
        <p>{kicker}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="返回顶部">
        <span>CX</span>
      </a>
      <nav aria-label="页面导航">
        <a href="#experience">经历</a>
        <a href="#projects">项目</a>
        <a href="#skills">技能</a>
        <a href="#contact">联系</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-content reveal">
        <div className="hero-meta">
          <span>BUPT</span>
          <span>2026 Master Candidate</span>
        </div>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-subtitle">{profile.subtitle}</p>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button primary" href="#experience">
            查看经历
          </a>
          <a className="button secondary" href={`mailto:${profile.email}`}>
            发送邮件
          </a>
        </div>
      </div>

      <aside className="signal-card reveal" aria-label="核心亮点">
        <div className="signal-card-header">
          <span>Platform Engineering Signal</span>
          <b>Live</b>
        </div>
        <div className="metric-grid">
          {profile.highlights.map((item) => (
            <div className="metric" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div className="terminal">
          <p>
            <span>$</span> redis streams async attribution
          </p>
          <p>
            <span>$</span> presto to starrocks migration
          </p>
          <p>
            <span>$</span> timeout dashboard unified ops
          </p>
        </div>
      </aside>
    </section>
  );
}

function ExperienceTimeline() {
  return (
    <div className="timeline">
      {experiences.map((item) => (
        <article className="timeline-card" key={item.company}>
          <div className="timeline-top">
            <div>
              <h3>{item.company}</h3>
              <p>{item.role}</p>
            </div>
            <time>{item.period}</time>
          </div>
          <div className="tag-row">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ul>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function ProjectShowcase() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.name}>
          <div className="project-head">
            <div>
              <h3>{project.name}</h3>
              <p>
                {project.role} · {project.period}
              </p>
            </div>
            <span>O2O Platform</span>
          </div>
          <p className="project-desc">{project.description}</p>
          <div className="stack-row">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <ul>
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function SkillMatrix() {
  return (
    <div className="skill-grid">
      {skills.map((group) => (
        <article className="skill-card" key={group.group}>
          <h3>{group.group}</h3>
          <div className="skill-tags">
            {group.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function Education() {
  return (
    <div className="education-list">
      {education.map((item) => (
        <article className="education-card" key={item.school}>
          <div>
            <h3>{item.school}</h3>
            <p>{item.degree}</p>
          </div>
          <div>
            <time>{item.period}</time>
            <span>{item.detail}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function ContactPanel() {
  const [copied, setCopied] = useState("");

  const handleCopy = async (label: string, value: string) => {
    await copyToClipboard(value);
    setCopied(label);
    window.setTimeout(() => setCopied(""), 1800);
  };

  return (
    <div className="contact-panel">
      <div>
        <h2>期待把复杂系统做得更稳、更快、更可观测。</h2>
        <p>
          当前面向 Java 后端研发、数据平台研发、基础架构提效相关机会。欢迎通过邮箱、电话或微信联系。
        </p>
      </div>
      <div className="contact-actions">
        <button onClick={() => handleCopy("邮箱", profile.email)}>
          <span>邮箱</span>
          <strong>{profile.email}</strong>
        </button>
        <button onClick={() => handleCopy("电话/微信", profile.phone)}>
          <span>电话 / 微信</span>
          <strong>{profile.phone}</strong>
        </button>
        {copied && <p className="copy-status">{copied}已复制</p>}
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnimatedBackground />
      <Header />
      <main>
        <Hero />
        <Section id="about" kicker="About" title="工程落地型后端候选人">
          <div className="about-panel">
            <p>
              北邮通信工程硕士，研究方向为视频行为识别，本科阶段 GPA 3.8/4.0，并获得两次国家奖学金。
            </p>
            <p>
              实习经历覆盖大数据查询平台、招聘软件后端和家政 O2O 平台，习惯用缓存、异步队列、SQL
              迁移、监控看板和接口重构解决真实业务问题。
            </p>
          </div>
        </Section>
        <Section id="experience" kicker="Experience" title="实习经历">
          <ExperienceTimeline />
        </Section>
        <Section id="projects" kicker="Project" title="核心项目">
          <ProjectShowcase />
        </Section>
        <Section id="skills" kicker="Skills" title="技术栈">
          <SkillMatrix />
        </Section>
        <Section id="education" kicker="Education" title="教育背景">
          <Education />
        </Section>
        <section className="section reveal" id="contact">
          <ContactPanel />
        </section>
      </main>
      <footer>
        <span>Chen Xu · Backend Engineering Portfolio</span>
      </footer>
    </>
  );
}

export default App;
