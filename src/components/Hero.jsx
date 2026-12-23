import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Chicago, neighborhood by neighborhood.</h1>
        <p>
          Local news and partner event discounts for Logan Square, Pilsen, Hyde Park,
          Wicker Park, Lincoln Park, and more — all in one subscription.
        </p>
        <div className="hero-actions">
          <Link to="/subscribe" className="btn btn-primary">
            Start your subscription
          </Link>
          <Link to="/articles" className="btn btn-ghost">
            Browse today's stories
          </Link>
        </div>
      </div>
    </section>
  );
}
