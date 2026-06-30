import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    label: "Coastal Luxury · New Jersey",
    title: "Fauzan Jersey Riviera",
    description:
      "An intimate shoreline sanctuary where transformative luxury meets the timeless rhythm of the Atlantic. Curated residences, signature dining, and a private beach club await.",
    href: "/fauzan-jersey-riviera",
    image:
      "https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/804eb77a-3243-4693-8bac-b4c6e3ead3d3_es3jx7.jpg",
  },
  {
    label: "Private Retreat · Atlanta",
    title: "Fauzan Country Club",
    description:
      "A private retreat for those who appreciate the finer rhythms of life. Championship grounds, signature dining, and an elevated members' lifestyle — built around community and discretion.",
    href: "/fauzan-country-club",
    image:
      "https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/e515bb80-bd56-4df4-b620-3fb5eb36c4b1_zm3ry0.jpg",
  },
  {
    label: "Curated",
    title: "Signature Experiences",
    description:
      "From bespoke weddings to brand activations, every occasion is elevated within the private grounds of the Fauzan estate.",
    href: "/exclusive-offers",
    image:
      "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/699b7b70db0af633bc5e29b1_Faena%20Residences%20Miami_Pistil-p-2000.jpg",
  },
];

const Showcase = () => {
  return (
    <section className="pb-16">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
        <h2 className="mb-10 text-center text-4xl font-light tracking-wide text-neutral-900 lg:mb-14 lg:text-5xl">
          The World of Fauzan
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4">
          {cards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group relative block aspect-2/3 overflow-hidden"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(min-width: 640px) 33vw, 100vw"
              />

              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 px-6 pb-8">
                <p className="mb-2 text-xs uppercase tracking-widest text-white/70">
                  {card.label}
                </p>
                <h3 className="text-xl font-light tracking-wide text-white lg:text-2xl">
                  {card.title}
                </h3>
                <h3 className="mt-2 text-base text-white/70 ">
                  {card.description}
                </h3>
                <span className="mt-4 inline-block text-xs uppercase tracking-widest text-white underline underline-offset-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Discover more
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
