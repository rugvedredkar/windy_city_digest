import { useEffect } from "react";

export default function LoganSquareArticle() {
  useEffect(() => {
    document.title = "Logan Square boulevard repaving to start next month | Windy City Digest";
  }, []);

  const section = { minHeight: "60vh", marginBottom: "2rem" };

  return (
    <article style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1>Logan Square boulevard repaving to start next month</h1>
      <p><em>Placeholder content, not a real publication.</em></p>

      <section style={section}>
        <h2>The plan</h2>
        <p>City crews will close two lanes starting in January as part of a long-delayed resurfacing project along the boulevard.</p>
        <p>The work is expected to run in phases, with the heaviest closures planned for weekday mornings.</p>
      </section>

      <section style={section}>
        <h2>What residents are saying</h2>
        <p>Neighbors say the repaving is overdue, though some worry about parking and bus delays during construction.</p>
        <p>Local businesses along the route are asking for clearer signage and a published schedule.</p>
      </section>

      <section style={section}>
        <h2>Detours and timing</h2>
        <p>Drivers are encouraged to use parallel side streets, and cyclists will be directed to a marked alternate path.</p>
        <p>Crews expect each phase to take about two weeks, weather permitting.</p>
      </section>
        <div id="article-depth-75" style={{ height: "1px" }} aria-hidden="true"></div>
      <section style={section}>
        <h2>What happens next</h2>
        <p>A public meeting will be held before work begins, and updates will be posted weekly.</p>
        <p>Final completion is targeted for early spring.</p>
      </section>
    </article>
  );
}