// Splits text into words, each wrapped for a masked "rise" reveal. Animate the inner span via `cls`.
export default function Split({ text, cls = "split-w" }: { text: string; cls?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[.22em] inline-block overflow-hidden pb-[.1em] align-top">
          <span className={`inline-block ${cls}`}>{w}</span>
        </span>
      ))}
    </>
  );
}
