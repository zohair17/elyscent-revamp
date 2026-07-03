import Image from "next/image";
import logo from "@/app/asset/logo.webp";

const support = ["Contact Us", "Exchange Policy", "Refund Policy", "Track order"];
const quickLinks = ["Terms of Service", "About Us", "Blog", "Search"];

function Instagram({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Facebook({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14 8.5h2.2V5.5H14c-2 0-3.4 1.4-3.4 3.5v1.8H8.4v3h2.2V21h3v-7.2h2.3l.4-3h-2.7V9.4c0-.6.3-.9 1.1-.9Z" />
    </svg>
  );
}

function TikTok({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.5 3c.3 2 1.5 3.4 3.5 3.6v2.6c-1.3.1-2.5-.3-3.6-1v5.7c0 3.2-2.4 5.5-5.4 5.5A5.3 5.3 0 0 1 5.5 14c0-3 2.4-5.3 5.6-5.1v2.7c-.4-.1-.8-.2-1.2-.2-1.4 0-2.5 1.1-2.5 2.6 0 1.5 1.1 2.6 2.6 2.6 1.5 0 2.6-1.1 2.6-2.8V3h3.4Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#1c1d1d] px-6 pb-10 pt-20 text-bone md:px-12 md:pt-24">
      <div className="mx-auto max-w-7xl">
        {/* Top: brand + columns */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-3">
            <a href="#" aria-label="Elyscents" className="block">
              <Image
                src={logo}
                alt="Elyscents"
                sizes="240px"
                className="h-16 w-auto brightness-0 invert"
              />
            </a>
          </div>

          {/* Support */}
          <div className="md:col-span-3">
            <h5 className="text-sm font-semibold uppercase tracking-[0.28em] text-bone">
              Support
            </h5>
            <ul className="mt-6 space-y-4">
              {support.map((link) => (
                <li key={link}>
                  <a href="#" className="text-bone/75 transition hover:text-bone">
                    <span className="nav-link">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h5 className="text-sm font-semibold uppercase tracking-[0.28em] text-bone">
              Quick Links
            </h5>
            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-bone/75 transition hover:text-bone">
                    <span className="nav-link">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="md:col-span-3">
            <h5 className="text-sm font-semibold uppercase tracking-[0.28em] text-bone">
              Get in touch
            </h5>
            <p className="mt-6 text-sm leading-relaxed text-bone/75">
              <span className="font-semibold text-bone">Customer Support</span> Mon –
              Sat: 10 AM – 10 PM , Sun 2 PM - 10 PM
            </p>
            <p className="mt-5 text-sm font-semibold text-bone">Contact</p>
            <p className="mt-1 text-sm text-bone/75">WhatsApp: 0301 2546333</p>
            <p className="mt-1 text-sm text-bone/75">Email: helloelyscents@gmail.com</p>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="mt-16 md:mt-20">
          <h5 className="text-sm font-semibold uppercase tracking-[0.28em] text-bone">
            Copyright Notice
          </h5>
          <p className="mt-4 max-w-5xl text-sm leading-relaxed text-bone/65">
            All content, images, and materials on this website are the intellectual
            property of Elyscents Pakistan. Unauthorized use, reproduction, or
            distribution is strictly prohibited and may result in legal action.
          </p>
        </div>

        {/* Social icons */}
        <div className="mt-14 flex items-center justify-center gap-7">
          <a href="#" aria-label="Instagram" className="text-bone/80 transition hover:text-bone">
            <Instagram className="h-6 w-6" />
          </a>
          <a href="#" aria-label="Facebook" className="text-bone/80 transition hover:text-bone">
            <Facebook className="h-6 w-6" />
          </a>
          <a href="#" aria-label="TikTok" className="text-bone/80 transition hover:text-bone">
            <TikTok className="h-6 w-6" />
          </a>
        </div>

        {/* Bottom line */}
        <p className="mt-8 text-center text-sm text-bone/55">
          © {new Date().getFullYear()} Elyscents Pakistan. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
