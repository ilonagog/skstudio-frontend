
"use client";

import Image from "next/image";
import Link from "next/link";

const hotspots = [
  {
    name: "Knitting",
    href: "/products?category=Clothing",
    left: "48.5%",
    top: "53%",
  },
  {
    name: "Ceramics",
    href: "/products?category=Home%20decor",
    left: "65%",
    top: "17%",
  },
  {
    name: "Ornaments",
    href: "/products?category=Home%20decor",
    left: "70%",
    top: "46%",
  },
  {
    name: "Painting",
    href: "/products?category=Painting",
    left: "49%",
    top: "78%",
  },
];

export default function InteractiveYarn() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#E9E5DC]">

      {/* Image and hotspots share the same coordinate system */}
      <div className="relative h-full w-full">

        <Image
          src="/homme.jpeg"
          alt="A collection of colorful yarn and handmade materials"
          fill
          priority
          sizes="100vw"
          className="object-contain"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />

        {/* BRAND */}
        <div className="absolute left-6 top-8 z-10 max-w-[280px] text-white drop-shadow-md md:left-12 md:top-12 md:max-w-[420px]">
          <p className="mb-4 text-[9px] uppercase text-[#686D62] tracking-[0.3em] md:text-xs">
            The world of handmade
          </p>
          <h1 className="font-serif text-4xl leading-tight text-[#686D62] md:text-6xl">
            SofiKa
          </h1>
          <p className="mt-3 font-serif text-base text-[#686D62] italic md:text-xl">
            Handmade with love.
          </p>
        </div>

        {/* HOTSPOTS */}
        {hotspots.map((spot) => (
          <Link
            key={spot.name}
            href={spot.href}
            aria-label={`Explore ${spot.name}`}
            className="group/spot absolute z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:h-14 md:w-14"
            style={{
              left: spot.left,
              top: spot.top,
            }}
          >
            <span className="absolute inset-0 rounded-full border border-white/80 bg-white/10 backdrop-blur-[2px] transition-all duration-300 group-hover/spot:scale-125 group-hover/spot:bg-white/30" />

            <span className="relative h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />

            <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-[#303A32]/85 px-4 py-2 font-serif text-sm tracking-wide text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover/spot:opacity-100 group-focus-visible/spot:opacity-100">
              {spot.name}
            </span>
          </Link>
        ))}

      </div>
    </div>
  );
}
