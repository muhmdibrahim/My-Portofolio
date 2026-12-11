import { Icon } from "../icons.jsx";

export function Projects({ items }) {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="eyebrow">02 / Projects</span>
          <h2 className="section-title">Selected work</h2>
          <p className="section-note">
            A mix of web platforms, desktop tools and a machine learning
            graduation project, each built end to end.
          </p>
        </div>

        <div className="projects-grid">
          {items.map((item, index) => (
            <article
              className="project"
              key={item.id}
              data-reveal
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="project-top">
                <span className="project-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="project-icon">
                  <Icon name={item.icon} />
                </span>
              </div>

              <h3 className="project-title">{item.title}</h3>
              <p className="project-cat">{item.category}</p>

              <div className="project-lines">
                {item.description.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>

              {item.tags ? (
                <div className="tags">
                  {item.tags.split(",").map((tag) => (
                    <span className="tag" key={tag}>
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              ) : null}

              <a
                className="project-link"
                href={item.url}
                target="_blank"
                rel="noopener"
              >
                View on GitHub
                <Icon name="arrowUpRight" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
