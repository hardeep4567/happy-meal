export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
}) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "left" ? "md:flex-row md:items-end md:justify-between" : "items-center text-center"
      }`}
    >
      <div className={align === "left" ? "max-w-[46ch]" : "max-w-[52ch]"}>
        {eyebrow && (
          <p className="eyebrow-serif text-[1.0625rem] italic">{eyebrow}</p>
        )}
        <h2 className="display-title mt-2 text-[clamp(2.15rem,4.4vw,3.5rem)] text-ink">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-taupe">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
