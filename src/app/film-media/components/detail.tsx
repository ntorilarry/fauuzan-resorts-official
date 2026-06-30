import Image from "next/image";
import Link from "next/link";

const highlights = [
  "23 acres of diverse filming locations",
  "Interior and exterior studio-ready spaces",
  "Full location permitting support",
  "Generator and power hookups",
  "Catering and crew accommodations",
  "Drone and aerial clearance assistance",
];

const Detail = () => (
  <section className="py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        <div className="lg:w-1/2">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            Location &amp; Production
          </p>
          <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
            Where Cinema Finds Its Stage
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-500">
            Fauzan&apos;s architecturally distinct estates offer productions an
            unmatched private setting — from sun-drenched oceanfront terraces to
            grand interior ballrooms and lush garden grounds. Our production team
            manages logistics, permitting, and on-site support from pre-production
            through wrap.
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm text-neutral-700">
                <span className="h-px w-4 shrink-0 bg-[#d6ac63]" />
                {h}
              </li>
            ))}
          </ul>
          <Link
            href="/reserve"
            className="mt-10 inline-flex border border-neutral-900 px-8 py-3 text-xs uppercase tracking-widest text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            Plan Your Experience
          </Link>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80"
            alt=""
            fill
            className="object-cover"
            sizes="(min-width:1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Detail;
