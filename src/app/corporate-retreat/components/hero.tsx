import Image from "next/image";

const Hero = () => (
  <div className="relative h-[60vh] overflow-hidden lg:h-[80vh]">
    <Image
      src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=80"
      alt=""
      fill
      priority
      className="object-cover"
      sizes="100vw"
    />
    <div className="absolute inset-0 bg-black/40" />
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
      <p className="text-[10px] uppercase tracking-widest text-white/65">
        Private Events
      </p>
      <h1 className="mt-4 text-5xl font-light text-white lg:text-7xl">
        Corporate Retreats
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
        Where strategic thinking meets inspired surroundings.
      </p>
    </div>
  </div>
);

export default Hero;
