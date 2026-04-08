"use client";

import { useState } from "react";
import Image from "next/image";
import MainLayout from "@/shared/mainLayout";

const collections = [
  "All Collections",
  "Outdoor Spaces",
  "Indoor Spaces",
  "Specialty Venues",
] as const;

type Collection = (typeof collections)[number];

interface FloorPlan {
  id: string;
  name: string;
  collection: Exclude<Collection, "All Collections">;
  bedrooms: number;
  bathrooms: number;
  sqft: string;
  image: string;
  highlight?: string;
}

const floorPlans: FloorPlan[] = [
  {
    id: "outdoor-01",
    name: "Main Estate Lawn",
    collection: "Outdoor Spaces",
    bedrooms: 300,
    bathrooms: 500,
    sqft: "Seated / Cocktail",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a6fa99c6276b84126_Faena%20Residences%20Miami_East%20Collection%20III%20Residence%2001%20Primary%20Bedroom-p-2000.jpg",
    highlight: "Primary Venue",
  },
  {
    id: "outdoor-02",
    name: "Golf Course Lawn",
    collection: "Outdoor Spaces",
    bedrooms: 250,
    bathrooms: 400,
    sqft: "Seated / Cocktail",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222acffed1e779141d165e_dining%20outside.webp",
    highlight: "Scenic Setting",
  },
  {
    id: "outdoor-03",
    name: "Pool Terrace",
    collection: "Outdoor Spaces",
    bedrooms: 150,
    bathrooms: 200,
    sqft: "Seated / Cocktail",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222989f82ce19cc03b1a8b_68138165f2c28efe0f4614cf_Res%20Features%20Kitchen.avif",
  },
  {
    id: "indoor-01",
    name: "Grand Hall",
    collection: "Indoor Spaces",
    bedrooms: 150,
    bathrooms: 225,
    sqft: "Seated / Cocktail",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222989f82ce19cc03b1a8b_68138165f2c28efe0f4614cf_Res%20Features%20Kitchen.avif",
    highlight: "Main Indoor Venue",
  },
  {
    id: "indoor-02",
    name: "Dining Room",
    collection: "Indoor Spaces",
    bedrooms: 75,
    bathrooms: 100,
    sqft: "Seated / Cocktail",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a6fa99c6276b84126_Faena%20Residences%20Miami_East%20Collection%20III%20Residence%2001%20Primary%20Bedroom-p-2000.jpg",
  },
  {
    id: "indoor-03",
    name: "Lower Level Entertainment",
    collection: "Indoor Spaces",
    bedrooms: 200,
    bathrooms: 200,
    sqft: "After Party",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222acffed1e779141d165e_dining%20outside.webp",
    highlight: "Nightclub",
  },
  {
    id: "special-01",
    name: "Spa & Wellness Building",
    collection: "Specialty Venues",
    bedrooms: 100,
    bathrooms: 100,
    sqft: "Wellness Event",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a2867f26f529438bcce47f_671693bd6ade975680cf1c02_faena_residences_skyline.jpg",
    highlight: "Brand Activations",
  },
  {
    id: "special-02",
    name: "Equestrian Grounds",
    collection: "Specialty Venues",
    bedrooms: 400,
    bathrooms: 500,
    sqft: "Tent Wedding / Festival",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/699b7b70db0af633bc5e29b1_Faena%20Residences%20Miami_Pistil-p-2000.jpg",
    highlight: "Large Format",
  },
];

const FloorPlans = () => {
  const [activeCollection, setActiveCollection] =
    useState<Collection>("All Collections");
  const [selectedPlan, setSelectedPlan] = useState<FloorPlan | null>(null);

  const filtered =
    activeCollection === "All Collections"
      ? floorPlans
      : floorPlans.filter((p) => p.collection === activeCollection);

  return (
    <MainLayout>
      {/* Page Header */}
      <section className="bg-white pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-[#d6ac63]">
              Fauzan Shore Club
            </p>
            <h1 className="mt-4 text-4xl font-light text-black sm:text-5xl lg:text-6xl">
              Event Spaces
            </h1>
            <p className="mt-6 text-base leading-relaxed text-gray-600 max-w-xl mx-auto">
              Explore the variety of indoor and outdoor event spaces across
              the 23-acre estate, each designed to accommodate intimate
              gatherings and large-scale celebrations.
            </p>
          </div>
        </div>
      </section>

      {/* Collection Stats */}
      <section className="bg-[#faf4f0] py-12 sm:py-16">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
            {[
              { value: "23.44", label: "Acres" },
              { value: "32,000+", label: "Sq Ft Estate" },
              { value: "500+", label: "Max Guests" },
              { value: "8+", label: "Event Spaces" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-light text-black sm:text-3xl lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-widest text-[#d6ac63]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Filters */}
      <section className="bg-white pt-12 pb-4 sm:pt-16 sm:pb-6">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {collections.map((col) => (
              <button
                key={col}
                onClick={() => setActiveCollection(col)}
                className={`px-6 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors duration-200 ${
                  activeCollection === col
                    ? "bg-[#d6ac63] text-white"
                    : "bg-transparent text-gray-600 border border-gray-300 hover:border-[#d6ac63] hover:text-[#d6ac63]"
                }`}
              >
                {col}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Floor Plan Cards */}
      <section className="bg-white py-8 sm:py-12">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((plan) => (
              <div
                key={plan.id}
                className="group cursor-pointer"
                onClick={() => setSelectedPlan(plan)}
              >
                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden rounded-lg">
                  <Image
                    src={plan.image}
                    alt={`${plan.collection} ${plan.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  {plan.highlight && (
                    <span className="absolute top-4 left-4 bg-[#d6ac63] text-white text-[10px] font-medium uppercase tracking-wider px-3 py-1.5">
                      {plan.highlight}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="mt-5">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#d6ac63]">
                    {plan.collection}
                  </p>
                  <h3 className="mt-1.5 text-xl text-black">{plan.name}</h3>

                  <div className="mt-3 flex items-center gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                        />
                      </svg>
                      {plan.bedrooms} Seated
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {plan.bathrooms} Cocktail
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
                        />
                      </svg>
                      {plan.sqft}
                    </span>
                  </div>

                  <div className="mt-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-800 border-b border-gray-800 pb-0.5 group-hover:text-[#d6ac63] group-hover:border-[#d6ac63] transition-colors">
                      View Details
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No floor plans in this collection yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <div
        className="relative py-24 sm:py-32 bg-black bg-cover bg-center mx-2 mb-2"
        style={{
          backgroundImage:
            "linear-gradient(#21362bb3, #21362bb3), url(https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a272adef8af4e05239afa0_66b51b22120c288af3521394_faena_background.jpg)",
          backgroundPosition: "0 0, 50% 0",
          backgroundSize: "auto, cover",
        }}
      >
        <div className="relative">
          <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl text-white font-light sm:text-4xl lg:text-5xl">
                Find Your Perfect Space
              </h2>
              <p className="mt-5 text-sm leading-6 font-normal text-white text-opacity-70">
                Our team is available to guide you through every event space
                and help you design the experience that perfectly suits your
                vision.
              </p>
              <a
                href="/contact-us"
                className="inline-block bg-[#d6ac63] mt-8 text-white hover:bg-[#d6ac63]/25 px-12 py-4 text-sm uppercase font-medium transition-colors"
              >
                Inquire Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="relative bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 text-gray-400 hover:text-gray-800 transition-colors"
              onClick={() => setSelectedPlan(null)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image Side */}
              <div className="relative aspect-square lg:aspect-auto lg:min-h-full">
                <Image
                  src={selectedPlan.image}
                  alt={`${selectedPlan.collection} ${selectedPlan.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Details Side */}
              <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-xs font-medium uppercase tracking-widest text-[#d6ac63]">
                  {selectedPlan.collection}
                </p>
                <h2 className="mt-2 text-3xl font-light text-black sm:text-4xl">
                  {selectedPlan.name}
                </h2>

                {selectedPlan.highlight && (
                  <span className="inline-block mt-3 bg-[#faf4f0] text-[#d6ac63] text-[10px] font-medium uppercase tracking-wider px-3 py-1.5 w-fit">
                    {selectedPlan.highlight}
                  </span>
                )}

                <div className="mt-8 w-12 h-px bg-[#d6ac63]" />

                <div className="mt-8 space-y-5">
                  {[
                    { label: "Seated Capacity", value: selectedPlan.bedrooms },
                    { label: "Cocktail Capacity", value: selectedPlan.bathrooms },
                    {
                      label: "Format",
                      value: selectedPlan.sqft,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between border-b border-gray-100 pb-4"
                    >
                      <span className="text-sm text-gray-500 uppercase tracking-wider">
                        {item.label}
                      </span>
                      <span className="text-base text-black">{item.value}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-sm leading-relaxed text-gray-600">
                  Each event space at Fauzan Shore Club is designed for
                  flexibility and elegance, with options for tented receptions,
                  open-air ceremonies, and indoor celebrations.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    href="/contact-us"
                    className="inline-block bg-[#d6ac63] text-white hover:bg-[#d6ac63]/25 px-8 py-3.5 text-sm uppercase font-medium transition-colors text-center"
                  >
                    Inquire About This Space
                  </a>
                  <a
                    href="/downloads"
                    className="inline-block border border-gray-300 text-gray-700 hover:border-[#d6ac63] hover:text-[#d6ac63] px-8 py-3.5 text-sm uppercase font-medium transition-colors text-center"
                  >
                    Download Brochure
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default FloorPlans;
