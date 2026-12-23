export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© 2026 Windy City Digest — placeholder content, not a real publication.</span>
        <div className="footer-links">
          <a href="#" onClick={(e) => e.preventDefault()}>About</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Contact</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
        </div>
      </div>
    </footer>
  );
}
