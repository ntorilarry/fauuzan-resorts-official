"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

const experiences = [
  {
    category: "Weddings & Celebrations",
    title: "Multi-Day Wedding Weekends",
    description:
      "From destination celebrations to luxury cultural weddings, host across 23 private acres with capacity for up to 500 guests.",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/699b7b70db0af633bc5e29b1_Faena%20Residences%20Miami_Pistil-p-2000.jpg",
    href: "/wedding-celebration",
  },
  {
    category: "Corporate & Private",
    title: "Retreats & Private Dinners",
    description:
      "Indoor spaces for 150–200 guests and outdoor capacity for 300–500, fully customizable within a private, gated environment.",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222acffed1e779141d165e_dining%20outside.webp",
    href: "/corporate-retreat",
  },
  {
    category: "Activations & Experiences",
    title: "Brand Partnerships",
    description:
      "A private luxury estate environment for immersive experiences, product launches, and experiential activations.",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a30ea3a52c606eb41_Faena%20Residences%20Miami_Terrace_Day-p-1600.jpg",
    href: "/brand-collaboration-activation",
  },
];

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} className="h-4 w-4">
    <path d="M19 12H5M5 12l6-6M5 12l6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} className="h-4 w-4">
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NavButton = ({ onClick, label, children }: { onClick: () => void; label: string; children: React.ReactNode }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className="flex h-11 w-11 items-center justify-center border border-neutral-300 text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
  >
    {children}
  </button>
);

const Values = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  const prev = () => swiperRef.current?.slidePrev();
  const next = () => swiperRef.current?.slideNext();

  return (
    <section className="py-20 lg:py-32">
      <div className="flex flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:gap-20 lg:px-10">

        {/* Left panel */}
        <div className="shrink-0 lg:w-80 xl:w-96">
          <h2 className="text-3xl font-light text-black">
            Seasonal Experiences
          </h2>
          <h3 className="mt-6 text-base text-gray-600">
            Across the Fauzan estate, discover curated experiences that
            provide an authentic connection to the property.
          </h3>

          {/* Desktop arrows — below text */}
          <div className="mt-10 hidden items-center gap-3 lg:flex">
            <NavButton onClick={prev} label="Previous"><ArrowLeft /></NavButton>
            <NavButton onClick={next} label="Next"><ArrowRight /></NavButton>
          </div>
        </div>

        {/* Right column: swiper + mobile arrows stacked */}
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {/* overflow-hidden clips the slides so they don't spill outside */}
          <div className="overflow-hidden">
            <Swiper
              slidesPerView="auto"
              spaceBetween={32}
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
            >
              {experiences.map((item) => (
                <SwiperSlide key={item.title} className="!w-64 sm:!w-80 lg:!w-96">
                  <div className="relative aspect-square w-full overflow-hidden">
                    <Image
                      className="object-cover"
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 24rem, 80vw"
                    />
                  </div>
                  <p className="mt-6 text-sm uppercase text-gray-500">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-xl font-light text-black">
                    {item.title}
                  </h3>
                  <h3 className="mt-3 text-base text-gray-600">
                    {item.description}
                  </h3>
                  <a
                    href={item.href}
                    className="mt-4 inline-block text-sm text-neutral-800 underline underline-offset-4 hover:text-neutral-600"
                  >
                    Discover more
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Mobile / tablet arrows — outside the overflow clip so they're always clickable */}
          <div className="flex items-center gap-3 lg:hidden">
            <NavButton onClick={prev} label="Previous"><ArrowLeft /></NavButton>
            <NavButton onClick={next} label="Next"><ArrowRight /></NavButton>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Values;
