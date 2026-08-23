// Shared wordmark — bold italic red text, no icon glyph (deliberately, to
// avoid resembling any third-party streaming platform's trademark mark).
export default function Logo({ className = "" }: { className?: string }) {
  return <span className={`font-black italic tracking-tight text-(--color-primary) ${className}`}>Digiflix</span>;
}
