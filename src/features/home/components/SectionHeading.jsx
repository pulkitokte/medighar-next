/**
 * Visible section heading for Home sections. Renders an h2 (the Hero owns
 * the page's only h1). `id` makes the heading a scroll target; scroll-mt
 * keeps it clear of the sticky navbar.
 * @param {{ id?: string, title: string, subtitle?: string }} props
 */
function SectionHeading({ id, title, subtitle }) {
  return (
    <div className="flex max-w-2xl flex-col items-center gap-3 text-center">
      <h2
        id={id}
        className="scroll-mt-24 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
