import { Icon } from "../icons.jsx";

export function Skills({ items }) {
  return (
    <section className="cards" id="skills">
      <h2 className="title">Skills</h2>
      <div className="content">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <div className="icon">
              <i className="ico">
                <Icon name={item.icon} />
              </i>
            </div>
            <div className="info">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
