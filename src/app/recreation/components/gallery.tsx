import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80",
  "https://images.unsplash.com/photo-1545809074-59472b3f5ecc?w=800&q=80",
];

const Gallery = () => (
  <section className="bg-white py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <h2 className="text-3xl font-light text-neutral-900 lg:text-4xl">
        The Activities
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">
        From the courts to the coastline — the Fauzan estate is designed for
        those who live life at full stride.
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
