"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="wrap py-24 md:py-32">
      <h1 className="h1">This page did not load</h1>
      <p className="lead mt-5">Something went wrong on our side. Please try again.</p>
      <button type="button" onClick={reset} className="btn btn--green mt-8">
        Try again
      </button>
    </section>
  );
}
