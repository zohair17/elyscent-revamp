"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Search, User, ShoppingBag } from "./Icons";
import logo from "@/app/asset/logo.webp";

const NAV = [
  "Home",
  "All Perfumes",
  "Agaaz Series",
  "Crazy Deals",
  "About Us",
  "Contact Us",
];

export default function Header() {
  return (
    <header className="relative z-40 w-full bg-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 pt-5 sm:px-6 sm:pt-6 md:px-10 md:pt-8">
        <motion.a
          href="#"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          aria-label="Elyscents"
          className="block shrink-0"
        >
          <Image
            src={logo}
            alt="Elyscents"
            priority
            sizes="(min-width: 1024px) 200px, (min-width: 768px) 160px, 120px"
            className="h-8 w-auto sm:h-9 md:h-11 lg:h-12"
          />
        </motion.a>

        <div className="flex items-center gap-2 text-ink sm:gap-4 md:gap-6">
          {[Search, User, ShoppingBag].map((Icon, i) => (
            <motion.button
              key={i}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
              className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-ink/[0.04]"
              aria-label={["Search", "Account", "Bag"][i]}
            >
              <Icon className="h-[18px] w-[18px]" />
              {i === 2 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-ink text-[10px] font-medium text-bone">
                  2
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <nav className="mx-auto mt-5 max-w-[1400px] border-t border-ink/10 px-4 sm:mt-6 sm:px-6 md:px-10">
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 py-3.5 text-[11px] uppercase tracking-[0.18em] text-ink/85 sm:gap-x-7 sm:py-4 sm:text-[12px] md:gap-x-9 md:text-[13px]">
          {NAV.map((label, idx) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + idx * 0.06,
                ease: [0.65, 0, 0.35, 1],
              }}
            >
              <a href="#" className="nav-link whitespace-nowrap">
                {label}
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
