import Image from "next/image";

const Features = () => {
  return (
    <section className="py-6">
      <div className="max-w-8xl px-4 mx-auto sm:px-6 lg:px-10">
        <p className="text-xs uppercase tracking-widest text-gray-500">
          The Wonders Of Fauzan
        </p>
        <h2 className="mt-3 text-3xl font-light text-black ">
          Moments of Transformation
        </h2>
        <a
          href="/contact-us"
          className="mt-4 inline-block text-sm text-neutral-800 underline underline-offset-4 hover:text-neutral-600"
        >
          Discover more
        </a>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="relative h-80 w-full overflow-hidden sm:h-[28rem] lg:h-[34rem]">
              <Image
                className="object-cover"
                src="https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/69a5f44c4612594071b782b5_d60846_93b4a1997582451d838cf6ae2776a3c2~mv2.jpg.avif"
                alt=""
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
              />
            </div>
            <p className="mt-6 text-xs uppercase tracking-widest text-gray-500">
              Private Estate
            </p>
            <h3 className="mt-2 text-xl font-light text-black">
              Find Serenity in Privacy
            </h3>
            <h3 className="mt-3 max-w-4xl text-sm leading-relaxed tracking-wider text-gray-600">
              Fauzan Shore Club is a 23-acre luxury estate located in Wall
              Township, New Jersey, offering a private setting for curated
              events, retreats, brand activations, and exclusive experiences.
            </h3>
            <a
              href="/contact-us"
              className="mt-4 inline-block text-sm text-neutral-800 underline underline-offset-4 hover:text-neutral-600"
            >
              Discover more
            </a>
          </div>

          <div>
            <div className="relative h-80 w-full overflow-hidden sm:h-[28rem] lg:h-[34rem]">
              <Image
                className="object-cover"
                src="https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67d9df854d51673971cf703b_faena%20lr.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <p className="mt-6 text-xs uppercase tracking-widest text-gray-500">
              Event Spaces
            </p>
            <h3 className="mt-2 text-xl font-light text-black">
              32,000+ Sq Ft of Estate Amenities
            </h3>
            <h3 className="mt-3 text-sm leading-relaxed tracking-wider text-gray-600">
              Expansive indoor spaces, multiple outdoor event areas, wellness
              facilities, and recreational amenities designed for high-end
              private gatherings.
            </h3>
            <a
              href="/floor-plans"
              className="mt-4 inline-block text-sm text-neutral-800 underline underline-offset-4 hover:text-neutral-600"
            >
              Discover more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
