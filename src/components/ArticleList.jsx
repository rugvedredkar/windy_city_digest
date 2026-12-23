import { articles } from '../data/dummyData.js';

export default function ArticleList({ limit }) {
  const shown = limit ? articles.slice(0, limit) : articles;

  return (
    <section className="section">
      <div className="container">
        <h2>Latest stories</h2>
        <div className="card-grid">
          {shown.map((a) => (
            <article className="card" key={a.id}>
              <div className="card-meta">
                <span className="tag">{a.neighborhood}</span>
                {a.premium && <span className="tag tag-premium">Premium</span>}
              </div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <div className="card-footer">
                <time>{a.date}</time>
                <button
                  className="btn btn-link"
                  onClick={() => alert(`Open article: ${a.title} — placeholder`)}
                >
                  {a.premium ? 'Unlock & read' : 'Read story'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
