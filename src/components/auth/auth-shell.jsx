import Link from "next/link";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-emerald-900 p-10 text-emerald-50 lg:flex">
        <Link href="/" className="text-2xl font-semibold tracking-tight">
          Shohayota
        </Link>
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold leading-snug">
            Small acts, shared by many, change a neighbourhood.
          </h2>
          <p className="max-w-md text-emerald-100/80">
            Join winter clothes drives, plantation days and clean-up events
            happening near you in Dhaka and beyond.
          </p>
        </div>
        <p className="text-sm text-emerald-200/70">
          Community service, organised together.
        </p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
          <p className="text-center text-sm text-muted-foreground">{footer}</p>
        </div>
      </section>
    </div>
  );
}