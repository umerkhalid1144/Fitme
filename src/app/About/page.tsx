"use client";

const pillars = [
  {
    title: "Equipment",
    copy: "Cardio, racks, and free weights for a full session without waiting on one machine.",
  },
  {
    title: "Coaches",
    copy: "Certified trainers who program the work and correct the lifts that usually get ignored.",
  },
  {
    title: "Memberships",
    copy: "Plans sized to a real week, from open-floor access to coached small groups.",
  },
  {
    title: "Hours",
    copy: "The floor stays open so early shifts and late nights both have a place to train.",
  },
];

export default function About() {
  return (
    <div className="bg-paper">
      <section className="bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">About the club</p>
          <h1 className="font-display mt-4 max-w-3xl text-5xl md:text-6xl font-semibold tracking-tight">
            Built in Lahore for people who train on purpose.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
            FitnessZone started in 2023 when Umer wanted a room that took training seriously and still felt open to first-timers. The club now welcomes members across Lahore and reaches Karachi and Islamabad.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-5">
        <article className="rounded-3xl bg-white p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-accent font-semibold">Mission</p>
          <h2 className="font-display mt-3 text-3xl font-semibold">Make a serious gym easy to join.</h2>
          <p className="mt-4 leading-relaxed text-zinc-600">
            Give people in Pakistan a clean floor, honest coaching, and a plan they can follow without translating fitness jargon.
          </p>
        </article>
        <article className="rounded-3xl bg-zinc-950 p-8 md:p-10 text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">Vision</p>
          <h2 className="font-display mt-3 text-3xl font-semibold">The club people recommend by name.</h2>
          <p className="mt-4 leading-relaxed text-zinc-300">
            Grow across South Asia by staying known for coaching, member care, and rooms that stay worth showing up to.
          </p>
        </article>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="font-display text-3xl font-semibold">Why members stay</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((item) => (
            <article key={item.title} className="rounded-3xl border border-zinc-200 bg-white p-6">
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-white p-8">
          <p className="text-sm text-zinc-500">Founder</p>
          <p className="font-display mt-1 text-2xl font-semibold">Umer Khalid</p>
          <p className="text-zinc-600">Founder & CEO, FitnessZone · Lahore</p>
          <p className="mt-4 text-sm">
            <a href="mailto:info@FitnessZone.com" className="text-accent hover:underline">info@FitnessZone.com</a>
            <span className="mx-2 text-zinc-300">/</span>
            +92 123 456 7890
          </p>
        </div>
      </section>
    </div>
  );
}
