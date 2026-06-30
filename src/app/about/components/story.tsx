import Image from "next/image";

const Story = () => (
  <section className="py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">

        <div className="lg:w-1/2">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            The Beginning
          </p>
          <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
            Built for Those Who Seek More
          </h2>
          <p className="mt-6 text-base leading-relaxed text-neutral-500">
            Fauzan Resorts was founded on a single conviction: that true luxury is not
            defined by scale, but by intention. What began as a vision to create a
            private sanctuary along the New Jersey coastline has grown into a collection
            of estates where every detail is considered, every experience is curated, and
            every guest is treated as a rare guest of the family.
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-500">
            From the shoreline lawns of the Jersey Riviera to the manicured grounds of
            the Atlanta Country Club, the Fauzan philosophy remains unchanged: the most
            meaningful moments happen when extraordinary surroundings meet absolute
            privacy.
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-500">
            Today, Fauzan stands as one of the most sought-after private estate
            collections on the East Coast — a destination for those who know that some
            experiences simply cannot be found in a hotel.
          </p>
        </div>

        <div className="relative aspect-[3/4] w-full overflow-hidden lg:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
            alt="Fauzan Estate"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Story;
