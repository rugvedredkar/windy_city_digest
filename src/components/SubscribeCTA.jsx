import { Link } from 'react-router-dom';

export default function SubscribeCTA() {
  return (
    <section className="section cta">
      <div className="container cta-inner">
        <h2>One subscription. Every neighborhood.</h2>
        <p>$12/month or $120/year — full access plus partner event discounts.</p>
        <Link to="/subscribe" className="btn btn-primary">
          See plans
        </Link>
      </div>
    </section>
  );
}
