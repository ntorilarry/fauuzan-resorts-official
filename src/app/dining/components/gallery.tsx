import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
];

const Gallery = () => (
  <section className="bg-white py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <h2 className="text-3xl font-light text-neutral-900 lg:text-4xl">
        The Table
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">
        Beautifully plated, perfectly timed, and set against a backdrop that
        makes every course unforgettable.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {images.map((src, i) => (
          <div key={i} className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={src}
              alt=""
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(min-width:1024px) 33vw, 100vw"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
