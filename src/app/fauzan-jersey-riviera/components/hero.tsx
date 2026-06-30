import Image from "next/image";

const Hero = () => (
  <div className="relative h-[70vh] overflow-hidden lg:h-screen">
    <Image
      src="https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/804eb77a-3243-4693-8bac-b4c6e3ead3d3_es3jx7.jpg"
      alt=""
      fill
      priority
      className="object-cover"
      sizes="100vw"
    />
    <div className="absolute inset-0 bg-black/35" />
    <div className="absolute inset-0 flex flex-col items-end justify-end px-8 pb-16 sm:px-12 lg:px-16">
      <p className="text-[10px] uppercase tracking-widest text-white/65">
        Coastal Luxury · New Jersey
      </p>
      <h1 className="mt-3 max-w-xl text-5xl font-light leading-tight text-white lg:text-6xl">
        Fauzan Jersey Riviera
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
        23 private oceanfront acres in Wall Township — a shoreline sanctuary
        for celebrations, retreats, and unforgettable private events.
      </p>
    </div>
  </div>
);

export default Hero;
