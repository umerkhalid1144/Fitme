"use client";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-white">FitnessZone</p>
            <p className="mt-4 max-w-sm leading-relaxed">
              A training club in Lahore for people who want coaching, clean equipment, and a schedule they can keep.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:border-white/40"
                >
                  <social.icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Visit</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white">Home</Link>
              </li>
              <li>
                <Link href="/About" className="hover:text-white">About</Link>
              </li>
              <li>
                <Link href="/#classes" className="hover:text-white">Classes</Link>
              </li>
              <li>
                <Link href="/Contact" className="hover:text-white">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Desk</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-accent" />
                Lahore, Pakistan
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent" />
                +92 123 456 7890
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <a href="mailto:info@fitnesszone.com" className="hover:text-white">info@fitnesszone.com</a>
              </li>
            </ul>
            <div className="mt-6 flex gap-4 text-sm">
              <Link href="/PrivacyPolicy" className="hover:text-white">Privacy</Link>
              <Link href="/TermsConditions" className="hover:text-white">Terms</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-zinc-500">
          © {year} FitnessZone. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
