"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="not-found section container">
      <p className="eyebrow">A little hiccup</p>
      <h1>
        Let’s try
        <br />
        <em>that again.</em>
      </h1>
      <p>Something interrupted your sweet escape.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
