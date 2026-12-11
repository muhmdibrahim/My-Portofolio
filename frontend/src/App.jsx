import { useEffect, useState } from "react";

import { fetchSite } from "./api.js";
import { Icon } from "./icons.jsx";
import { Experience } from "./sections/Experience.jsx";
import { Projects } from "./sections/Projects.jsx";
import { Skills } from "./sections/Skills.jsx";
import { useReveal } from "./useReveal.js";

const THEME_KEY = "theme";

function useTheme() {
  // Dark is the default; a stored preference wins.
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch (error) {
      stored = null;
    }
    setIsDark(stored !== "light");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light-theme", !isDark);
  }, [isDark]);

  function toggle() {
    setIsDark((current) => {
      const next = !current;
      try {
        localStorage.setItem(THEME_KEY, next ? "dark" : "light");
      } catch (error) {
        // Storage can be blocked; the theme still switches for this visit.
      }
      return next;
    });
  }

  return [isDark, toggle];
}

function useScrolled(threshold = 8) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > threshold);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return isScrolled;
}

function useScrollToTop(threshold = 500) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsVisible(window.scrollY > threshold);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return isVisible;
}

function splitList(value) {
  return (value || "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function Socials({ profile }) {
  const links = [
    { icon: "linkedin", href: profile.linkedin_url, label: "LinkedIn" },
    { icon: "github", href: profile.github_url, label: "GitHub" },
    { icon: "mail", href: `mailto:${profile.email}`, label: "Email" },
    { icon: "facebook", href: profile.facebook_url, label: "Facebook" },
    { icon: "youtube", href: profile.youtube_url, label: "YouTube" },
  ].filter((link) => link.href);

  return (
    <div className="socials">
      {links.map((link) => (
        <a key={link.label} href={link.href} aria-label={link.label}>
          <Icon name={link.icon} />
        </a>
      ))}
    </div>
  );
}

function ApiCard({ profile, stack, experienceCount, projectCount }) {
  const role = profile.headline.split(",")[0];
  // A short, readable slice of the stack for the card, in a fixed order.
  const preferred = ["Python", "Django", "React", "PostgreSQL"];
  const preview = preferred.filter((item) => stack.includes(item)).slice(0, 3);
  const previewStack = preview.length > 0 ? preview : stack.slice(0, 3);

  return (
    <div className="code-card">
      <div className="code-head">
        <span className="code-dot" />
        <span className="code-dot" />
        <span className="code-dot" />
        <span className="code-title">GET /api/site/</span>
      </div>
      <pre className="code-body">
        <div className="code-line">
          <span className="tok-punc">{"{"}</span>
        </div>
        <div className="code-line">
          {"  "}
          <span className="tok-key">&quot;name&quot;</span>
          <span className="tok-punc">: </span>
          <span className="tok-str">&quot;{profile.name}&quot;</span>
          <span className="tok-punc">,</span>
        </div>
        <div className="code-line">
          {"  "}
          <span className="tok-key">&quot;role&quot;</span>
          <span className="tok-punc">: </span>
          <span className="tok-str">&quot;{role}&quot;</span>
          <span className="tok-punc">,</span>
        </div>
        <div className="code-line">
          {"  "}
          <span className="tok-key">&quot;stack&quot;</span>
          <span className="tok-punc">: [</span>
          {previewStack.map((item, index) => (
            <span key={item}>
              <span className="tok-str">&quot;{item}&quot;</span>
              {index < previewStack.length - 1 ? <span className="tok-punc">, </span> : null}
            </span>
          ))}
          <span className="tok-punc">],</span>
        </div>
        <div className="code-line">
          {"  "}
          <span className="tok-key">&quot;experience&quot;</span>
          <span className="tok-punc">: </span>
          <span className="tok-num">{experienceCount}</span>
          <span className="tok-punc">,</span>
        </div>
        <div className="code-line">
          {"  "}
          <span className="tok-key">&quot;projects&quot;</span>
          <span className="tok-punc">: </span>
          <span className="tok-num">{projectCount}</span>
        </div>
        <div className="code-line">
          <span className="tok-punc">{"}"}</span>
        </div>
      </pre>
      <span className="live-pill">
        <span className="dot" />
        Django REST API
      </span>
    </div>
  );
}

export default function App() {
  const [site, setSite] = useState(null);
  const [error, setError] = useState(null);
  const [isDark, toggleTheme] = useTheme();
  const isScrolled = useScrolled();
  const showToTop = useScrollToTop();

  // Reveal targets only exist once the API content is on the page.
  useReveal(Boolean(site));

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
      <div className="page">
        <p className="page-status">
          The content API is not reachable right now.
          <br />
          You can still reach me at{" "}
          <a href="mailto:mibrahimmanagement@gmail.com">mibrahimmanagement@gmail.com</a>.
        </p>
      </div>
    );
  }

  if (!site) {
    return (
      <div className="page">
        <p className="page-status">Loading…</p>
      </div>
    );
  }

  const { profile, experience, skills, projects } = site;
  const stack = splitList(profile.stack);

  return (
    <div className="page">
      <div className="bg-aura" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <header className={`site-header${isScrolled ? " is-stuck" : ""}`} id="header">
        <div className="wrap">
          <a className="brand" href="#header">
            <span className="brand-mark" aria-hidden="true">
              MI
            </span>
            <span className="brand-name">{profile.name}</span>
          </a>

          <nav className="nav" aria-label="Sections">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              <Icon name={isDark ? "sun" : "moon"} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <span className="pill">
                <span className="dot" />
                {profile.location}
              </span>
              <h1 className="hero-title">{profile.name}</h1>
              <p className="hero-role">{profile.headline}</p>
              <p className="hero-summary">{profile.summary}</p>

              <div className="cta-row">
                <a
                  className="btn btn-primary"
                  href={profile.cv_path}
                  download="Muhammed-Ibrahim-CV.pdf"
                >
                  <Icon name="download" />
                  Download CV
                </a>
                <a className="btn btn-ghost" href="#projects">
                  See projects
                  <Icon name="arrowUpRight" />
                </a>
              </div>

              <Socials profile={profile} />
            </div>

            <div className="hero-visual">
              <ApiCard
                profile={profile}
                stack={stack}
                experienceCount={experience.length}
                projectCount={projects.length}
              />
            </div>
          </div>
        </section>

        {stack.length > 0 && (
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...stack, ...stack].map((item, index) => (
                <span className="chip" key={`${item}-${index}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        <Experience items={experience} />
        <Projects items={projects} />
        <Skills items={skills} />

        <section className="section" id="contact">
          <div className="wrap">
            <div className="contact-card" data-reveal>
              <span className="eyebrow">04 / Contact</span>
              <h2 className="contact-title">Let&apos;s collaborate!</h2>
              <p className="contact-text">
                Email is the fastest way to reach me. I work on Python and Django
                applications, and I am based in {profile.location}.
              </p>
              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                  <Icon name="mail" />
                  Email me
                </a>
                {profile.phone ? (
                  <a
                    className="btn btn-ghost"
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  >
                    <Icon name="phone" />
                    {profile.phone}
                  </a>
                ) : null}
              </div>
              <div className="contact-meta">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <a href={profile.github_url} target="_blank" rel="noopener">
                  {profile.github_url.replace("https://", "")}
                </a>
                <a href={profile.linkedin_url} target="_blank" rel="noopener">
                  {profile.linkedin_url.replace("https://www.", "").replace("https://", "")}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="footer-note">React frontend · Django REST Framework API</span>
          <button
            type="button"
            className="footer-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            Back to top
            <Icon name="arrowUp" />
          </button>
        </div>
      </footer>

      {showToTop && (
        <button
          type="button"
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <Icon name="arrowUp" />
        </button>
      )}
    </div>
  );
}
