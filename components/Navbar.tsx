"use client";

import Image from "next/image";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Bienfaits", "الفوائد", "#benefits"],
  ["Graines", "البذور", "#seeds"],
  ["Produits", "المنتجات", "#products"],
  ["Contact", "تواصل", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="absolute left-1/2 top-7 z-20 w-[calc(100%-2rem)] max-w-[850px] -translate-x-1/2 rounded-[28px] border border-white/45 bg-white/20 px-4 py-3 text-white shadow-[0_18px_45px_rgba(38,55,47,0.18)] backdrop-blur-xl md:px-7"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center"
          aria-label="Turath home"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-14 w-20 place-items-center">
            <Image
              src="/Turath.svg"
              alt="Turath"
              width={72}
              height={96}
              className="h-16 w-auto brightness-0 invert"
              priority
            />
          </span>
        </a>

        <div className="hidden items-center gap-7 text-[13px] font-medium md:flex">
          {links.map(([fr, ar, href]) => (
            <a
              href={href}
              key={fr}
              className="flex items-center gap-1.5 transition hover:text-warm-sand"
            >
              <span>{fr}</span>
              <span className="font-arabic text-[12px]" dir="rtl" lang="ar">
                {ar}
              </span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#products"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/15 transition hover:bg-white/25"
            aria-label="Open cart"
          >
            <ShoppingBag size={22} strokeWidth={1.7} />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/15 transition hover:bg-white/25 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      <div
        className={`grid overflow-hidden transition-all duration-300 md:hidden ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mt-4 grid gap-2 border-t border-white/20 pt-4">
          {links.map(([fr, ar, href]) => (
            <a
              href={href}
              key={fr}
              className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition hover:bg-white/12"
              onClick={() => setOpen(false)}
            >
              <span>{fr}</span>
              <span className="font-arabic text-sm text-warm-sand" dir="rtl" lang="ar">
                {ar}
              </span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
