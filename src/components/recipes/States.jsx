import Link from "next/link";
import { SearchX, AlertTriangle, RefreshCw } from "lucide-react";
import PlateIllustration from "@/components/common/PlateIllustration";

export function EmptyState({
  title = "Nothing on the pass",
  description = "We couldn't find any recipes matching that search. Try a different dish name, category or cuisine.",
  actionLabel = "Browse all recipes",
  actionHref = "/recipes",
  onAction,
}) {
  return (
    <div className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-rule bg-white/55 px-8 py-16 text-center">
      <PlateIllustration className="w-[220px] max-w-full" />
      <h3 className="font-display mt-6 text-[1.75rem] font-semibold text-ink">{title}</h3>
      <p className="mt-3 max-w-[46ch] text-[1rem] leading-relaxed text-taupe">{description}</p>
      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark"
        >
          <SearchX size={16} />
          {actionLabel}
        </button>
      ) : (
        <Link
          href={actionHref}
          className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark"
        >
          <SearchX size={16} />
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center rounded-[1.75rem] border border-coral/30 bg-coral-tint/50 px-8 py-14 text-center">
      <AlertTriangle size={34} className="text-coral-dark" strokeWidth={1.8} />
      <h3 className="font-display mt-5 text-[1.55rem] font-semibold text-ink">
        The kitchen is out of reach
      </h3>
      <p className="mt-3 max-w-[48ch] text-[1rem] leading-relaxed text-ink-soft">
        {message || "We couldn't load recipes right now. Please try again in a moment."}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-coral-dark"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      )}
    </div>
  );
}
