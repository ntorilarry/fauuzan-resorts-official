import Image from "next/image";

const images = [
  { src: "https://images.unsplash.com/photo-1540541338537-6949e5a7c70c?w=800&q=80", span: "lg:col-span-2 lg:row-span-2" },
  { src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80", span: "" },
  { src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80", span: "" },
  { src: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80", span: "" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80", span: "" },
];

const Gallery = () => (
  <section className="bg-white py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        The Property
      </p>
      <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        A Visual Tour
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative overflow-hidden ${img.span} ${i === 0 ? "aspect-square col-span-2 row-span-2" : "aspect-square"}`}
          >
            <Image
              src={img.src}
              alt=""
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(min-width: 1024px) 50vw, 50vw"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
