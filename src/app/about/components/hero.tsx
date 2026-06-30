import Image from "next/image";

const Hero = () => (
  <div className="relative h-[60vh] overflow-hidden lg:h-[80vh]">
    <Image
      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
      alt=""
      fill
      priority
      className="object-cover object-center"
      sizes="100vw"
    />
    <div className="absolute inset-0 bg-black/40" />
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
      <p className="text-[10px] uppercase tracking-widest text-white/65">
        Our Story
      </p>
      <h1 className="mt-4 text-5xl font-light text-white lg:text-7xl">
        About Fauzan Resorts
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
        A legacy of private luxury, built on the belief that the finest
        experiences are those that cannot be replicated.
      </p>
    </div>
  </div>
);

export default Hero;
