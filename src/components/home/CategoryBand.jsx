"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CategoryBand({ categories = [] }) {
  if (!categories.length) return null;

  return (
    <div className="hide-scrollbar -mx-5 flex snap-x snap-mandatory gap-7 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
      {categories.map((category, index) => (
        <motion.div
          key={category.idCategory}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 snap-start"
        >
          <Link
            href={`/recipes?category=${encodeURIComponent(category.strCategory)}`}
            className="focus-ring group flex w-[168px] flex-col items-center rounded-2xl px-2 py-3 text-center"
          >
            <div className="relative h-[132px] w-[132px] overflow-hidden rounded-full border border-rule bg-paper-2">
              {category.strCategoryThumb && (
                <Image
                  src={category.strCategoryThumb}
                  alt={category.strCategory}
                  fill
                  sizes="132px"
                  className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                />
              )}
              <div className="absolute inset-0 rounded-full ring-0 ring-coral transition-all duration-500 group-hover:ring-[3px]" />
            </div>
            <h3 className="font-display mt-4 text-[1.0625rem] font-semibold text-ink">
              {category.strCategory}
            </h3>
            <span className="mt-1.5 inline-flex items-center gap-1 text-[0.6875rem] uppercase tracking-[0.16em] text-taupe transition-colors duration-300 group-hover:text-coral-dark">
              Browse <ArrowUpRight size={13} />
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
