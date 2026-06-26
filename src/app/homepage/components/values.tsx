"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

const experiences = [
  {
    category: "Weddings & Celebrations",
    title: "Multi-Day Wedding Weekends",
    description:
      "From destination celebrations to luxury cultural weddings, host across 23 private acres with capacity for up to 500 guests.",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/699b7b70db0af633bc5e29b1_Faena%20Residences%20Miami_Pistil-p-2000.jpg",
    href: "/contact-us",
  },
  {
    category: "Corporate & Private",
    title: "Retreats & Private Dinners",
    description:
      "Indoor spaces for 150–200 guests and outdoor capacity for 300–500, fully customizable within a private, gated environment.",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222acffed1e779141d165e_dining%20outside.webp",
    href: "/contact-us",
  },
  {
    category: "Activations & Experiences",
    title: "Brand Partnerships",
    description:
      "A private luxury estate environment for immersive experiences, product launches, and experiential activations.",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a30ea3a52c606eb41_Faena%20Residences%20Miami_Terrace_Day-p-1600.jpg",
    href: "/contact-us",
  },
];

const Values = () => {
  return (
    <section className=" py-20 lg:py-32">
      <div className="flex flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:gap-20 lg:px-10">
        <div className="shrink-0 lg:w-80 xl:w-96 ">
          <h2 className="text-3xl font-light text-black">
            Seasonal Experiences
          </h2>
          <h3 className="mt-6 text-sm tracking-wider leading-relaxed text-gray-600">
            Across the Fauzan estate, discover curated experiences that
            provide an authentic connection to the property.
          </h3>
        </div>

        <Swiper slidesPerView="auto" spaceBetween={48} className="min-w-0 flex-1">
          {experiences.map((item) => (
            <SwiperSlide key={item.title} className="!w-72 sm:!w-80 lg:!w-96">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  className="object-cover"
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 24rem, 80vw"
                />
              </div>
              <p className="mt-6 text-xs uppercase tracking-widest text-gray-500">
                {item.category}
              </p>
              <h3 className="mt-2 text-lg tracking-widest font-light text-black">
                {item.title}
              </h3>
              <h3 className="mt-3 text-sm tracking-wider leading-relaxed text-gray-600">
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
    </section>
  );
};

export default Values;
