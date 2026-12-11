export function Experience({ items }) {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="eyebrow">01 / Experience</span>
          <h2 className="section-title">Experience &amp; education</h2>
        </div>

        <ol className="timeline">
          {items.map((item, index) => (
            <li
              className="tl-item"
              key={item.id}
              data-reveal
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <span className="tl-when">{item.period}</span>
              <h3 className="tl-role">{item.role}</h3>
              <p className="tl-where">
                {[item.company, item.place].filter(Boolean).join(" · ")}
              </p>
              <p className="tl-text">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
