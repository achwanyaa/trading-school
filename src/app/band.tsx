import type { ReactNode } from "react";

export function Title({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="band yel">
      <div className="in">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </header>
  );
}
export function Band({ children }: { children: ReactNode }) {
  return <section className="band"><div className="in">{children}</div></section>;
}
