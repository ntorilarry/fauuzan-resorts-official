import Image from "next/image";
import Link from "next/link";

const locations = [
  {
    name: "Fauzan Jersey Riviera",
    location: "Wall Township, New Jersey",
    description: "Our flagship oceanfront estate — 23 private acres on the Jersey Shore, available exclusively for your celebration.",
    image: "https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/804eb77a-3243-4693-8bac-b4c6e3ead3d3_es3jx7.jpg",
    href: "/fauzan-jersey-riviera",
  },
  {
    name: "Fauzan Country Club",
    location: "Atlanta, Georgia",
    description: "A private members' retreat built around championship golf, curated dining, and the finest rhythms of estate living.",
    image: "https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/e515bb80-bd56-4df4-b620-3fb5eb36c4b1_zm3ry0.jpg",
    href: "/fauzan-country-club",
  },
];

const Locations = () => (
  <section className="bg-[#f3efe6] py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Our Estates
      </p>
      <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        Two Locations, One Standard
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {locations.map((loc) => (
          <Link key={loc.name} href={loc.href} className="group block overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={loc.image}
                alt={loc.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="pt-6">
              <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                {loc.location}
              </p>
              <h3 className="mt-2 text-2xl font-light text-neutral-900">
                {loc.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                {loc.description}
              </p>
              <span className="mt-4 inline-block text-sm text-neutral-800 underline underline-offset-4 transition-colors group-hover:text-neutral-500">
                Explore estate
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Locations;
