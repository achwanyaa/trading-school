"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="band">
      <div className="in">
        <h1>We couldn’t load this</h1>
        <p>The database may be asleep or your internet may be down. Nothing you saved is lost.</p>
        <button className="go" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
