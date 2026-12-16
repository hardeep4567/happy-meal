import Link from "next/link";
import PlateIllustration from "@/components/common/PlateIllustration";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col items-center px-5 py-28 text-center sm:px-8">
      <PlateIllustration className="w-[240px] max-w-full" />
      <p className="eyebrow mt-8">Error 404</p>
      <h1 className="display-title mt-4 text-[clamp(2.5rem,6vw,4.25rem)] text-ink">
        This plate came back empty.
      </h1>
      <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-taupe">
        The page you were looking for isn&apos;t on the pass. Head back to the index and
        find something worth cooking instead.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark"
        >
          Back to home
        </Link>
        <Link
          href="/recipes"
          className="focus-ring inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-coral hover:text-coral-dark"
        >
          Explore recipes
        </Link>
      </div>
    </div>
  );
}
