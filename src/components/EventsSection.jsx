import { events } from '../data/dummyData.js';

export default function EventsSection({ limit }) {
  const shown = limit ? events.slice(0, limit) : events;

  return (
    <section className="section section-alt">
      <div className="container">
        <h2>Partner events near you</h2>
        <div className="card-grid">
          {shown.map((e) => (
            <article className="card" key={e.id}>
              <div className="card-meta">
                <span className="tag">{e.neighborhood}</span>
              </div>
              <h3>{e.name}</h3>
              <p>{e.discount}</p>
              <div className="card-footer">
                <time>{e.date}</time>
                <button
                  className="btn btn-link"
                  onClick={() => alert(`Redeem discount: ${e.name} — placeholder`)}
                >
                  Redeem discount
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
