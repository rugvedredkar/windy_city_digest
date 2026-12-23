import { NavLink, Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Windy City Digest
        </Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/events">Events</NavLink>
        </nav>
        <div className="header-actions">
          {/* dummy buttons — no auth wired up yet */}
          <button className="btn btn-ghost" onClick={() => alert('Log in — placeholder')}>
            Log in
          </button>
          <Link to="/subscribe" className="btn btn-primary">
            Subscribe
          </Link>
        </div>
      </div>
    </header>
  );
}
