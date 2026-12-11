import { Icon } from "../icons.jsx";

export function Experience({ items }) {
  return (
    <section className="cards experience" id="experience">
      <h2 className="title">Experience</h2>
      <div className="content">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <div className="icon">
              <i className="ico">
                <Icon name={item.icon} />
              </i>
            </div>
            <div className="info">
              <h3>{item.role}</h3>
              <p className="exp-meta">
                {[item.company, item.place, item.period].filter(Boolean).join(" · ")}
              </p>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
