import Link from "next/link";
import Logo from "@/components/common/Logo";

const exploreLinks = [
  { href: "/recipes", label: "All recipes" },
  { href: "/recipes?category=Seafood", label: "Seafood" },
  { href: "/recipes?category=Dessert", label: "Desserts" },
  { href: "/recipes?category=Vegetarian", label: "Vegetarian" },
  { href: "/favorites", label: "Your favourites" },
];

const aboutLinks = [
  { href: "https://www.themealdb.com/about.php", label: "About TheMealDB" },
  { href: "https://www.themealdb.com/api.php", label: "API documentation" },
  { href: "https://www.themealdb.com/donate.php", label: "Support the database" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule bg-paper-2">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={40} />
              <span className="font-display text-[1.5rem] font-black tracking-[-0.02em] text-ink">
                Happy Meal
              </span>
            </div>
            <p className="mt-5 max-w-[34ch] text-[0.9375rem] leading-relaxed text-taupe">
              A quiet, well-organised recipe index. Search thousands of dishes by name,
              ingredient mood, category or cuisine — then keep the ones you love.
            </p>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-[0.9375rem] text-ink-soft hover:text-coral-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Source</p>
            <ul className="mt-5 space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-[0.9375rem] text-ink-soft hover:text-coral-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Newsletter-ish</p>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-taupe">
              One recipe worth cooking, every Friday. No spam, just dinner.
            </p>
            <form className="mt-5 flex items-center gap-2 border-b border-ink/20 pb-2">
              <input
                type="email"
                required
                placeholder="you@kitchen.com"
                className="w-full bg-transparent text-[0.9375rem] text-ink placeholder:text-taupe/70"
              />
              <button
                type="submit"
                className="eyebrow whitespace-nowrap text-coral-dark hover:text-coral"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-rule pt-7 text-[0.8125rem] text-taupe sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Hardeep Singh. All rights reserved.</p>
          <p>
            Recipe data &amp; photography courtesy of{" "}
            <a
              href="https://www.themealdb.com"
              target="_blank"
              rel="noreferrer"
              className="link-underline text-coral-dark"
            >
              TheMealDB
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}


