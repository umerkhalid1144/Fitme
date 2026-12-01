"use client";

export default function ContactPage() {
  return (
    <section className="bg-paper py-16 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-zinc-950 text-white p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">Desk</p>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight">Ask about a membership.</h1>
          <p className="mt-4 text-zinc-300 leading-relaxed">
            Share your name, a way to reach you, and what you want from training. The desk replies with a plan, not a brochure.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="text-zinc-500">Email</dt>
              <dd className="mt-1">info@fitnesszone.com</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Phone</dt>
              <dd className="mt-1">+92 123 456 7890</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Studio</dt>
              <dd className="mt-1">Lahore, Pakistan</dd>
            </div>
          </dl>
        </div>

        <form
          className="lg:col-span-3 rounded-3xl bg-white p-8 md:p-10 shadow-sm border border-zinc-100"
          onSubmit={(event) => event.preventDefault()}
        >
          <h2 className="font-display text-2xl font-semibold text-zinc-950">Send a note</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-zinc-700">
              Name
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="rounded-2xl border border-zinc-200 bg-paper px-4 py-3 font-normal outline-none focus:border-zinc-950"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-zinc-700">
              Email
              <input
                type="email"
                name="email"
                placeholder="you@email.com"
                className="rounded-2xl border border-zinc-200 bg-paper px-4 py-3 font-normal outline-none focus:border-zinc-950"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-zinc-700">
              Message
              <textarea
                name="message"
                placeholder="Goals, schedule, or a question"
                className="h-36 rounded-2xl border border-zinc-200 bg-paper px-4 py-3 font-normal outline-none focus:border-zinc-950"
              />
            </label>
            <button
              type="submit"
              className="mt-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              Send message
            </button>
          </div>
        </form>
      </div>

      <div className="max-w-6xl mx-auto mt-6 h-80 overflow-hidden rounded-3xl border border-zinc-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.6890447853744!2d74.35462247549993!3d31.480003974247425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391906963cc117a9%3A0x58ab1f7303677c44!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="FitnessZone location in Lahore"
        />
      </div>
    </section>
  );
}
