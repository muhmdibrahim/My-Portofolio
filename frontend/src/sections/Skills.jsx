import { Icon } from "../icons.jsx";

export function Skills({ items }) {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="eyebrow">03 / Skills</span>
          <h2 className="section-title">What I work with</h2>
        </div>

        <div className="skills-grid">
          {items.map((item, index) => (
            <article
              className="skill"
              key={item.id}
              data-reveal
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="skill-title">
                <Icon name={item.icon} />
                {item.title}
              </h3>
              <p className="skill-text">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
