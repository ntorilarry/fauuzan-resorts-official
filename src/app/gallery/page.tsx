"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import MainLayout from "@/shared/mainLayout";

const categories = [
  "All",
  "Estate Grounds",
  "Event Spaces",
  "Amenities",
  "Architecture",
] as const;

type Category = (typeof categories)[number];

interface GalleryImage {
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
  span?: "tall" | "wide";
}

const galleryImages: GalleryImage[] = [
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/699b7b70db0af633bc5e29b1_Faena%20Residences%20Miami_Pistil-p-2000.jpg",
    alt: "Fauzan Resorts Pistil",
    category: "Architecture",
    span: "tall",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222acffed1e779141d165e_dining%20outside.webp",
    alt: "Outdoor Dining",
    category: "Amenities",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222989f82ce19cc03b1a8b_68138165f2c28efe0f4614cf_Res%20Features%20Kitchen.avif",
    alt: "Residence Kitchen",
    category: "Event Spaces",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a6fa99c6276b84126_Faena%20Residences%20Miami_East%20Collection%20III%20Residence%2001%20Primary%20Bedroom-p-2000.jpg",
    alt: "Primary Bedroom",
    category: "Event Spaces",
    span: "wide",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a2867f26f529438bcce47f_671693bd6ade975680cf1c02_faena_residences_skyline.jpg",
    alt: "Fauzan Resorts Skyline",
    category: "Estate Grounds",
    span: "wide",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a272adef8af4e05239afa0_66b51b22120c288af3521394_faena_background.jpg",
    alt: "Faena Background",
    category: "Estate Grounds",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/69a5f44c4612594071b782b5_d60846_93b4a1997582451d838cf6ae2776a3c2~mv2.jpg.avif",
    alt: "Fauzan Resorts Detail",
    category: "Architecture",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/699b7b70db0af633bc5e29b1_Faena%20Residences%20Miami_Pistil-p-2000.jpg",
    alt: "Faena Pistil Sculpture",
    category: "Amenities",
    span: "tall",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222acffed1e779141d165e_dining%20outside.webp",
    alt: "Al Fresco Dining",
    category: "Amenities",
    span: "wide",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a6fa99c6276b84126_Faena%20Residences%20Miami_East%20Collection%20III%20Residence%2001%20Primary%20Bedroom-p-2000.jpg",
    alt: "East Collection Bedroom",
    category: "Event Spaces",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a2867f26f529438bcce47f_671693bd6ade975680cf1c02_faena_residences_skyline.jpg",
    alt: "Miami Skyline View",
    category: "Estate Grounds",
  },
  {
    src: "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/68222989f82ce19cc03b1a8b_68138165f2c28efe0f4614cf_Res%20Features%20Kitchen.avif",
    alt: "Gourmet Kitchen",
    category: "Event Spaces",
    span: "wide",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  }, []);

  const navigateLightbox = useCallback(
    (direction: -1 | 1) => {
      if (lightboxIndex === null) return;
      const next = lightboxIndex + direction;
      if (next >= 0 && next < filtered.length) {
        setLightboxIndex(next);
      }
    },
    [lightboxIndex, filtered.length],
  );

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
              Gallery
            </h1>
            <p className="mt-6 text-base leading-relaxed text-gray-600 max-w-xl mx-auto">
              Explore the refined elegance of Fauzan Shore Club &mdash; from
              expansive estate grounds and resort-style pools to luxurious
              indoor spaces designed for unforgettable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-white pb-8">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors duration-200 ${
                  activeCategory === cat
                    ? "bg-[#d6ac63] text-white"
                    : "bg-transparent text-gray-600 border border-gray-300 hover:border-[#d6ac63] hover:text-[#d6ac63]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="bg-white py-8 sm:py-12">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((image, index) => (
              <div
                key={`${image.alt}-${index}`}
                className="break-inside-avoid group cursor-pointer overflow-hidden rounded-lg"
                onClick={() => openLightbox(index)}
              >
                <div
                  className={`relative overflow-hidden ${
                    image.span === "tall"
                      ? "aspect-3/4"
                      : image.span === "wide"
                        ? "aspect-16/10"
                        : "aspect-4/3"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-medium">
                      {image.alt}
                    </p>
                    <p className="text-white/70 text-xs uppercase tracking-wider mt-1">
                      {image.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No images in this category yet.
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
                Experience It In Person
              </h2>
              <p className="mt-5 text-sm leading-6 font-normal text-white text-opacity-70">
                Schedule a private tour to experience the unparalleled beauty
                and exclusivity of Fauzan Shore Club firsthand.
              </p>
              <a
                href="/contact-us"
                className="inline-block bg-[#d6ac63] mt-8 text-white hover:bg-[#d6ac63]/25 px-12 py-4 text-sm uppercase font-medium transition-colors"
              >
                Schedule a Tour
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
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

          {/* Previous */}
          {lightboxIndex > 0 && (
            <button
              className="absolute left-4 sm:left-8 text-white/70 hover:text-white transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Next */}
          {lightboxIndex < filtered.length - 1 && (
            <button
              className="absolute right-4 sm:right-8 text-white/70 hover:text-white transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          {/* Image */}
          <div
            className="relative w-[90vw] h-[80vh] max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
            <div className="absolute bottom-0 left-0 right-0 text-center py-4">
              <p className="text-white text-base font-medium">
                {filtered[lightboxIndex].alt}
              </p>
              <p className="text-white/50 text-xs uppercase tracking-wider mt-1">
                {filtered[lightboxIndex].category} &middot; {lightboxIndex + 1}{" "}
                / {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default Gallery;
