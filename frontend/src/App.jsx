import { useEffect, useState } from "react";

import { fetchSite } from "./api.js";
import { Icon } from "./icons.jsx";
import { Experience } from "./sections/Experience.jsx";
import { Projects } from "./sections/Projects.jsx";
import { Skills } from "./sections/Skills.jsx";

function useTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem("theme");
    } catch (error) {
      stored = null;
    }
    setIsDark(stored === "dark");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDark);
  }, [isDark]);

  function toggle() {
    setIsDark((current) => {
      const next = !current;
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch (error) {
        // Storage can be blocked; the theme still switches for this visit.
      }
      return next;
    });
  }

  return [isDark, toggle];
}

function useScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsVisible(window.scrollY > 400);
    }

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return isVisible;
}

function SocialIcons({ profile, className = "social-icons" }) {
  const links = [
    { icon: "linkedin", href: profile.linkedin_url, label: "LinkedIn" },
    { icon: "github", href: profile.github_url, label: "GitHub" },
    { icon: "mail", href: `mailto:${profile.email}`, label: "Email" },
    { icon: "facebook", href: profile.facebook_url, label: "Facebook" },
    { icon: "youtube", href: profile.youtube_url, label: "YouTube" },
  ].filter((link) => link.href);

  return (
    <div className={className}>
      {links.map((link) => (
        <a key={link.label} href={link.href} aria-label={link.label}>
          <i className="ico">
            <Icon name={link.icon} />
          </i>
        </a>
      ))}
    </div>
  );
}

export default function App() {
  const [site, setSite] = useState(null);
  const [error, setError] = useState(null);
  const [isDark, toggleTheme] = useTheme();
  const showScrollTop = useScrollToTop();

  useEffect(() => {
    let cancelled = false;

    fetchSite()
      .then((payload) => {
        if (!cancelled) setSite(payload);
      })
      .catch((problem) => {
        if (!cancelled) setError(problem.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <p className="page-status">
        The content API is not reachable right now.
        <br />
        You can still reach me at{" "}
        <a href="mailto:mibrahimmanagement@gmail.com">mibrahimmanagement@gmail.com</a>.
      </p>
    );
  }

  if (!site) {
    return <p className="page-status">Loading…</p>;
  }

  const { profile, experience, skills, projects } = site;

  return (
    <>
      <header id="header">
        <a href="#header" className="logo">
          <Icon name="logo" />
          {profile.name}
        </a>
        <nav className="navigation">
          <a href="#skills">Skills</a>
          <a href="#projects" id="projects-link">
            Projects
          </a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="main">
        <div>
          <h2>
            Hello, I'm {profile.name}
            <br />
            <span>{profile.headline}</span>
          </h2>
          <h3>{profile.summary}</h3>
          <a
            href={profile.cv_path}
            download="Muhammed-Ibrahim-CV.pdf"
            className="btn btn-primary"
            role="button"
            id="main-btn"
          >
            Download My CV
          </a>
          <SocialIcons profile={profile} />
        </div>
      </section>

      <Experience items={experience} />
      <Skills items={skills} />
      <Projects items={projects} />

      <section className="cards contact" id="contact">
        <h2 className="title">Let's collaborate!</h2>
        <div className="content">
          <div className="card">
            <div className="icon">
              <i className="ico">
                <Icon name="phone" />
              </i>
            </div>
            <div className="info">
              <h3>Phone</h3>
              <p>
                <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
              </p>
            </div>
          </div>
          <div className="card">
            <a href={`mailto:${profile.email}`} className="email-link">
              <div className="icon">
                <i className="ico">
                  <Icon name="envelope" />
                </i>
              </div>
              <div className="email-info">
                <h3>Email</h3>
                <p>{profile.email}</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-title">
          &copy; 2026 <span>{profile.name}</span>
        </p>
        <div className="credits">
          Built with{" "}
          <i className="ico">
            <Icon name="heart" />
          </i>{" "}
          by{" "}
          <a href={`mailto:${profile.email}`} className="email-link">
            muhmdibrahim
          </a>
        </div>
        <SocialIcons profile={profile} />
        <p className="stack-note">React frontend · Django REST Framework API</p>
      </footer>

      {showScrollTop && (
        <button
          className="scroll-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      )}

      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? "☀️ Light" : "🌙 Dark"}
      </button>
    </>
  );
}
