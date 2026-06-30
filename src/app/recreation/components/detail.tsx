import Image from "next/image";
import Link from "next/link";

const highlights = [
  "Oceanfront water sports",
  "Private tennis courts",
  "Heated outdoor swimming pools",
  "Beach volleyball & lawn games",
  "Kayaking & paddleboarding",
  "Cycling trails across the estate",
];

const Detail = () => (
  <section className="py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        <div className="lg:w-1/2">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            Estate Recreation
          </p>
          <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
            Every Day, A New Adventure
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-500">
            Beyond the obvious grandeur, Fauzan estates are built for living. From
            oceanfront water sports to private tennis matches at sunset, the
            estate&apos;s recreational offerings provide the kind of active luxury
            that keeps guests returning season after season.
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
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80"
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
