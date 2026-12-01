"use client";
import Link from "next/link";
import Image from "next/image";

const stats = [
  { value: "24/7", label: "Floor access" },
  { value: "50+", label: "Expert trainers" },
  { value: "12", label: "Weekly classes" },
  { value: "4", label: "Cities in Pakistan" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-76px)] bg-zinc-950 text-white overflow-hidden">
      <Image
        src="/image/Hero.jpg"
        alt="Athletes training at FitnessZone"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-zinc-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end min-h-[calc(100vh-76px)] pb-10 pt-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-zinc-300 mb-6">
            <span className="h-px w-8 bg-accent" />
            Lahore · Premium training
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight">
            Train with intent.
            <span className="block text-zinc-300">Leave stronger.</span>
          </h1>
          <p className="mt-6 text-lg text-zinc-300 max-w-xl leading-relaxed">
            FitnessZone is a private training floor in Pakistan — coaches, serious equipment, and classes that fit a real schedule.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/Contact"
              className="inline-flex justify-center px-7 py-3.5 bg-accent text-white text-sm font-semibold rounded-full hover:bg-red-700 transition-colors"
            >
              Start a membership
            </Link>
            <Link
              href="/About"
              className="inline-flex justify-center px-7 py-3.5 border border-white/25 text-white text-sm font-semibold rounded-full hover:bg-white hover:text-zinc-950 transition-colors"
            >
              About the club
            </Link>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 border-t border-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="py-5 pr-6">
              <dt className="font-display text-3xl font-semibold">{stat.value}</dt>
              <dd className="mt-1 text-sm text-zinc-400">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
