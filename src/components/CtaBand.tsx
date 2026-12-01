import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="bg-paper pb-20 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 px-8 py-14 md:px-14 md:py-16 text-white">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">Membership</p>
            <h2 className="font-display mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
              A floor that expects you to show up.
            </h2>
            <p className="mt-4 text-zinc-300 leading-relaxed">
              Tell us your goal and schedule. We’ll match a plan, a coach, and a first week that doesn’t waste your time.
            </p>
            <Link
              href="/Contact"
              className="mt-8 inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              Talk to the desk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
