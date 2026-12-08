function SectionHeading({ label, title, description, className = "" }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {label && (
        <span className="text-xs uppercase tracking-[0.25em] text-accent">
          {"// "}
          {label}
        </span>
      )}
      <h2 className="text-3xl xl:text-5xl font-extrabold leading-tight">{title}</h2>
      {description && (
        <p className="max-w-2xl text-surface/60">{description}</p>
      )}
    </div>
  );
}

export default SectionHeading;
