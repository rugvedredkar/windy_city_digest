const plans = [
  {
    id: 'monthly',
    name: 'Premium Monthly',
    price: '$12/month',
    perks: ['Full access, every neighborhood', 'Partner event discounts', 'Cancel anytime'],
  },
  {
    id: 'yearly',
    name: 'Premium Yearly',
    price: '$120/year',
    perks: ['Everything in Monthly', '2 months free vs. paying monthly', 'Priority support'],
  },
];

export default function SubscribePage() {
  const handleSubscribe = (planId) => {
    // Placeholder only — a real submit would call the billing/subscription
    // system described in the capstone doc, then confirm entitlement before
    // routing the reader into the app.
    alert(`Subscribe to ${planId} plan — placeholder, no payment wired up`);
  };

  return (
    <div className="page-header">
      <div className="container">
        <h1>Choose your plan</h1>
        <p>One subscription covers every city edition.</p>
        <div className="plan-grid">
          {plans.map((p) => (
            <div className="plan-card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="plan-price">{p.price}</p>
              <ul>
                {p.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
              <button className="btn btn-primary" onClick={() => handleSubscribe(p.id)}>
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
