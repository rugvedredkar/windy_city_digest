import { articles } from '../data/dummyData.js';

const ARTICLE_LINKS = {
  'Logan Square boulevard repaving to start next month': '/articles/logan-square-repaving',
};

export default function ArticleList({ limit }) {
  const shown = limit ? articles.slice(0, limit) : articles;

  return (
    <section className="section">
      <div className="container">
        <h2>Latest stories</h2>
        <div className="card-grid">
          {shown.map((a) => {
            const href = ARTICLE_LINKS[a.title];
            return (
              <article className="card" key={a.id}>
                <div className="card-meta">
                  <span className="tag">{a.neighborhood}</span>
                  {a.premium && <span className="tag tag-premium">Premium</span>}
                </div>
                <h3>
                  {href ? (
                    <a href={href} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {a.title}
                    </a>
                  ) : (
                    a.title
                  )}
                </h3>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}