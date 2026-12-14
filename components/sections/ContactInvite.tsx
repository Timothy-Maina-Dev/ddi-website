import Link from "next/link";

export function ContactInvite({
  title = "Bring your voice into the conversation",
  text = "Ask a question, invite us to facilitate, or explore how we could work together.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-dark bg-blue text-cream">
      <div className="wrap flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 className="h2 text-cream">{title}</h2>
          <p className="mt-4 max-w-[52ch] text-lg">{text}</p>
        </div>
        <Link href="/contact" className="btn btn--gold shrink-0">
          Contact us
        </Link>
      </div>
    </section>
  );
}
