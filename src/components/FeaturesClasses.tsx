"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

const classes = [
  {
    title: "Running Marathon",
    trainer: "Jecy Deoko",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80",
    time: "Sat · 6:30 AM",
    intensity: "High",
    description: "A paced cardio block for members who want distance without guessing the plan.",
  },
  {
    title: "Mindful Meditation",
    trainer: "David Fahim",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
    time: "Tue · 8:00 AM",
    intensity: "Low",
    description: "Guided stillness to bring the nervous system down after hard training weeks.",
  },
  {
    title: "Spin Cycling",
    trainer: "Selina Stuart",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
    time: "Mon · 6:00 AM",
    intensity: "Medium",
    description: "Indoor cycling with a set playlist and a coach who calls the intervals.",
  },
  {
    title: "Martial Arts",
    trainer: "David Smith",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=900&q=80",
    time: "Tue · 5:00 PM",
    intensity: "High",
    description: "Striking and footwork that build discipline as much as conditioning.",
  },
  {
    title: "Yoga Flow",
    trainer: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80",
    time: "Mon · 7:00 AM",
    intensity: "Low",
    description: "A flowing sequence for hips, shoulders, and a quieter head.",
  },
  {
    title: "Strength Training",
    trainer: "Alex Johnson",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80",
    time: "Tue · 6:00 AM",
    intensity: "Medium",
    description: "Barbell strength with coaching on the lifts that matter most.",
  },
];

export default function FeaturedClasses() {
  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const nextCount = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      setVisibleCount(nextCount);
      setIndex((current) => Math.min(current, Math.max(0, classes.length - nextCount)));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, classes.length - visibleCount);
  const visible = classes.slice(index, index + visibleCount);

  return (
    <section id="classes" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-accent font-semibold mb-3">This week</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-zinc-950">
              Featured classes
            </h2>
            <p className="mt-3 text-zinc-600 max-w-xl">
              Small groups, named coaches, and a timetable you can actually keep.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIndex((current) => Math.max(0, current - 1))}
              disabled={index === 0}
              aria-label="Previous classes"
              className="h-11 w-11 rounded-full border border-zinc-200 text-zinc-900 disabled:opacity-30 hover:border-zinc-900 transition-colors"
            >
              <ChevronLeft className="mx-auto" size={18} />
            </button>
            <button
              onClick={() => setIndex((current) => Math.min(maxIndex, current + 1))}
              disabled={index >= maxIndex}
              aria-label="Next classes"
              className="h-11 w-11 rounded-full border border-zinc-200 text-zinc-900 disabled:opacity-30 hover:border-zinc-900 transition-colors"
            >
              <ChevronRight className="mx-auto" size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-3xl border border-zinc-200 bg-paper">
              <div className="relative h-56">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-zinc-900">
                  {item.intensity}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-zinc-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
                <div className="mt-5 flex items-center justify-between text-sm text-zinc-700">
                  <span>{item.trainer}</span>
                  <span className="inline-flex items-center gap-1.5 text-zinc-500">
                    <Clock size={14} />
                    {item.time}
                  </span>
                </div>
                <button className="mt-6 w-full rounded-full bg-zinc-950 py-3 text-sm font-semibold text-white hover:bg-accent transition-colors">
                  Reserve a spot
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
