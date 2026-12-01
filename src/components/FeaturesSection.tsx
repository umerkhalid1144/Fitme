"use client";
import Link from "next/link";

const categories = [
  {
    title: "Strength",
    description: "Olympic platforms, free weights, and coached lifting for muscle and bone density.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
    points: ["Muscle and power", "Coached technique", "Metabolic lift"],
  },
  {
    title: "Conditioning",
    description: "Track, rower, and bike work that builds a heart that can keep up with the rest of your life.",
    image:
      "https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=1200&q=80",
    points: ["Cardio capacity", "Fatigue control", "Leg strength"],
  },
  {
    title: "Recovery",
    description: "Yoga and mobility sessions so training stays sustainable, not just intense.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    points: ["Mobility", "Breath work", "Stress down"],
  },
];

const reasons = [
  { value: "Open floor", title: "Train on your hours", copy: "Members have access around the clock, so the session fits the day." },
  { value: "Full kit", title: "Equipment that holds up", copy: "Cardio, racks, and free weights kept in working order." },
  { value: "Coaches", title: "People who watch form", copy: "Certified trainers for first sessions and longer programs." },
];

export default function FeaturesSection() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-accent font-semibold mb-3">The floor</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-zinc-950">
              Three ways to train
            </h2>
          </div>
          <p className="text-zinc-600 max-w-md leading-relaxed">
            Pick a lane or mix them. Every program is built around strength, conditioning, and the recovery that keeps you coming back.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {categories.map((category) => (
            <article
              key={category.title}
              className="group relative min-h-[420px] overflow-hidden rounded-3xl bg-zinc-900"
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-zinc-950/10" />
              <div className="relative flex h-full min-h-[420px] flex-col justify-end p-7 text-white">
                <h3 className="font-display text-3xl font-semibold">{category.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200">{category.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.points.map((point) => (
                    <li key={point} className="rounded-full border border-white/20 px-3 py-1 text-xs text-zinc-100">
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#classes"
                  className="mt-6 text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  See class times
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-px overflow-hidden rounded-3xl bg-zinc-200">
          {reasons.map((reason) => (
            <div key={reason.title} className="bg-white p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-accent font-semibold">{reason.value}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-zinc-950">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{reason.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
