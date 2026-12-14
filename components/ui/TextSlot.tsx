/** Marks wording the client still has to send. Renders the real text once it exists. */
export function TextSlot({ need, children, className = "" }: { need: string; children?: React.ReactNode; className?: string }) {
  if (children) return <div className={className}>{children}</div>;
  return (
    <p className={`rounded-brand border border-dashed border-green/50 bg-sand/60 px-4 py-3 text-base text-ink ${className}`}>
      <strong className="font-semibold">To be supplied:</strong> {need}
    </p>
  );
}
