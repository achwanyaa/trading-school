import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="band yel">
        <div className="in">
          <h1>From “what’s a pip?” to running a bot farm</h1>
          <p>Two hours a day for 26 weeks, 4 January to 4 July 2027.</p>
        </div>
      </header>
      <section className="band">
        <div className="in">
          <h2>Ready so far</h2>
          <p>Connect an AI, then try Monday’s teach-back with it. The route, the lessons and the practice market come next.</p>
          <div className="row">
            <Link className="btn go" href="/settings/ai">Connect an AI</Link>
            <Link className="btn" href="/tutor">Teach it back</Link>
          </div>
        </div>
      </section>
    </>
  );
}
