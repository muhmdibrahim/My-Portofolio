import { Icon } from "../icons.jsx";

export function Projects({ items }) {
  return (
    <section className="projects" id="projects">
      <h2 className="title">Projects</h2>
      <div className="content">
        {items.map((item) => (
          <div className="project-card" key={item.id}>
            <div className="icon">
              <i className="ico">
                <Icon name={item.icon} />
              </i>
            </div>
            <div className="project-info">
              <p className="project-category">
                <strong>{item.category}</strong>
                {item.description.split("\n").map((line, index) => (
                  <span key={index}>
                    <br />
                    {line}
                  </span>
                ))}
              </p>
              <strong className="project-title">
                <span>{item.title}</span>
                <a href={item.url} className="more-details" target="_blank" rel="noopener">
                  More details
                </a>
              </strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
