"use client";

import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";

export default function SearchBar({
  onSubmit,
  placeholder = "Search 1,000+ recipes — try “chicken”, “pasta”, “curry”",
  size = "large",
  defaultValue = "",
}) {
  const [value, setValue] = useState(defaultValue);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(value.trim());
  };

  const isLarge = size === "large";

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`flex w-full items-center gap-2 border border-ink/12 bg-white/95 px-2 py-2 shadow-[0_24px_50px_-30px_rgba(34,26,20,0.6)] backdrop-blur transition-colors duration-300 focus-within:border-coral/60 ${
        isLarge ? "rounded-full p-2" : "rounded-full"
      }`}
    >
      <Search
        size={isLarge ? 22 : 18}
        className="ml-3 shrink-0 text-taupe"
        strokeWidth={2}
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        aria-label="Search recipes"
        className={`w-full bg-transparent text-ink placeholder:text-taupe/80 ${
          isLarge ? "px-2 py-3 text-[1.0625rem]" : "px-2 py-2 text-[0.9375rem]"
        }`}
      />
      <button
        type="submit"
        className={`focus-ring group inline-flex shrink-0 items-center gap-2 rounded-full bg-coral font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-coral-dark ${
          isLarge ? "px-7 py-4 text-[0.8125rem]" : "px-5 py-2.5 text-[0.75rem]"
        }`}
      >
        <span>{isLarge ? "Find" : "Search"}</span>
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </form>
  );
}
