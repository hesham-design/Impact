import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./logo-path";

/** Impact wordmark with the "Advisory" descriptor, set to match the approved logo. */
export function Logo({ tone = "navy", size = "md" }: { tone?: "navy" | "white"; size?: "md" | "lg" }) {
  const h = size === "lg" ? "h-10" : "h-[30px]";
  const sub = size === "lg" ? "text-[11px]" : "text-[9px]";
  return (
    <span className={`inline-flex flex-col items-center gap-1.5 ${tone === "white" ? "text-white" : "text-navy"}`}>
      <svg viewBox={WORDMARK_VIEWBOX} className={`${h} w-auto`} aria-hidden="true" focusable="false">
        <path fill="currentColor" fillRule="evenodd" d={WORDMARK_PATH} />
      </svg>
      <span className={`${sub} font-semibold uppercase leading-none tracking-[0.62em] [margin-inline-end:-0.62em]`}>Advisory</span>
    </span>
  );
}
