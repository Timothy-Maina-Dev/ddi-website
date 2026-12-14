import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap py-24 md:py-32">
      <h1 className="h1">This page could not be found</h1>
      <p className="lead mt-5">The link may be old, or the address may have been typed incorrectly.</p>
      <Link href="/" className="btn btn--green mt-8">
        Go to the homepage
      </Link>
    </section>
  );
}
