import Image from "next/image";

const amenities = [
  ["Championship Golf", "Private Caddy Service"],
  ["Members' Restaurant", "Wine Cellar & Bar"],
  ["Full-Service Spa", "Personal Training"],
  ["Private Suites", "24/7 Concierge"],
];

const Overview = () => (
  <section className="py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">

        <div className="relative aspect-[4/5] w-full overflow-hidden lg:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1200&q=80"
            alt="Fauzan Country Club golf course"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>

        <div className="lg:w-1/2">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            Members' Life
          </p>
          <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
            A Club Built for Discerning Lives
          </h2>
          <p className="mt-6 text-base leading-relaxed text-neutral-500">
            Fauzan Country Club is not simply a golf course — it is a way of
            life. Set across manicured grounds in Atlanta, the Club offers its
            members an environment of unmatched refinement: championship sport,
            expert wellness, and dining experiences that rival the finest
            restaurants in the city.
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-500">
            Membership is limited and by invitation only, ensuring that the
            intimacy and exclusivity that define the Fauzan experience are
            always preserved.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-neutral-200 pt-10">
            {amenities.map(([a, b]) => (
              <div key={a} className="flex flex-col gap-3">
                {[a, b].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-neutral-700">
                    <span className="h-px w-4 shrink-0 bg-[#d6ac63]" />
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Overview;
