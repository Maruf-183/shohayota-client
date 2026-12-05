export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-10 space-y-2 text-center">
      <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}