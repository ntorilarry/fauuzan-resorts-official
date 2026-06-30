import Image from "next/image";
import Link from "next/link";
import MainLayout from "@/shared/mainLayout";

const stats = [
  { value: "23", label: "Private Acres" },
  { value: "3", label: "Residence Types" },
  { value: "12", label: "Total Units" },
  { value: "24/7", label: "Estate Concierge" },
];

const units = [
  {
    type: "Garden Villa",
    beds: "3 – 4 Bedrooms",
    size: "From 3,200 sq ft",
    description:
      "Nestled within the estate's landscaped gardens, each Garden Villa offers a private terrace, plunge pool, and direct access to shared estate amenities. Designed for families seeking a permanent private retreat.",
    features: ["Private plunge pool", "Landscaped terrace", "Smart home system", "Dedicated parking"],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
  },
  {
    type: "Oceanfront Residence",
    beds: "4 – 5 Bedrooms",
    size: "From 5,000 sq ft",
    description:
      "The pinnacle of coastal living. Each Oceanfront Residence commands unobstructed views of the Jersey shore from floor-to-ceiling glass, with a private infinity pool and direct beach access via a gated pathway.",
    features: ["Private infinity pool", "Direct beach access", "Chef's kitchen", "Home cinema"],
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=80",
  },
  {
    type: "Penthouse Suite",
    beds: "5 – 6 Bedrooms",
    size: "From 7,800 sq ft",
    description:
      "A singular expression of estate living across two floors. The Penthouse Suites occupy the crown of the estate's principal building, with wraparound terraces, a private rooftop lounge, and a dedicated service entrance.",
    features: ["Wraparound terrace", "Rooftop lounge", "Private lift access", "Butler service"],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80",
  },
];

const amenities = [
  "Full estate concierge service",
  "Access to all Fauzan event spaces",
  "Private chef on request",
  "Valet and chauffeured transfers",
  "Spa and wellness facility access",
  "Championship golf course access",
  "Secured gated community",
  "Dedicated property management team",
];

const ResidencesPage = () => (
  <MainLayout>
    {/* Hero */}
    <section className="relative flex h-[60vh] min-h-[420px] items-end bg-neutral-900">
      <Image
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
        alt=""
        fill
        priority
        className="object-cover opacity-45"
        sizes="100vw"
      />
      <div className="relative z-10 mx-auto w-full max-w-8xl px-4 pb-14 sm:px-6 lg:px-10">
        <p className="text-[10px] uppercase tracking-widest text-white/50">
          Private Ownership
        </p>
        <h1 className="mt-3 text-5xl font-light text-white lg:text-6xl">
          Residences
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
          Own a piece of New Jersey&apos;s most exclusive private estate. A
          collection of twelve residences within the grounds of Fauzan Shore
          Club, available to a select few.
        </p>
      </div>
    </section>

    {/* Stats */}
    <section className="border-b border-neutral-200 bg-[#f3efe6]">
      <div className="mx-auto grid max-w-8xl grid-cols-2 divide-x divide-neutral-200 px-4 sm:grid-cols-4 sm:px-6 lg:px-10">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center py-10 text-center">
            <span className="text-4xl font-light text-neutral-900">{s.value}</span>
            <span className="mt-2 text-[10px] uppercase tracking-widest text-neutral-400">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>

    {/* Overview */}
    <section className="mx-auto max-w-8xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-20">
        <div className="lg:w-[45%]">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            About the Collection
          </p>
          <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
            Live Within the Estate
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-neutral-500">
            The Fauzan Residences Collection offers a rare opportunity to own
            within a living, breathing private estate. Residents enjoy
            unrestricted access to all Fauzan Shore Club amenities alongside
            the privacy and permanence of their own home.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-neutral-500">
            Each residence is designed by the same studio behind the estate&apos;s
            principal architecture — ensuring a seamless dialogue between
            private and communal space. Interiors are bespoke to owner
            specification within a curated design framework.
          </p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:flex-1">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&q=80"
            alt=""
            fill
            className="object-cover"
            sizes="(min-width:1024px) 55vw, 100vw"
          />
        </div>
      </div>
    </section>

    {/* Unit types */}
    <section className="bg-[#f3efe6] py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
        <p className="text-[10px] uppercase tracking-widest text-neutral-400">
          Residence Types
        </p>
        <h2 className="mt-3 text-4xl font-light text-neutral-900">
          The Collection
        </h2>
        <div className="mt-12 flex flex-col gap-16">
          {units.map((u, i) => (
            <div
              key={u.type}
              className={`flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden lg:w-[55%]">
                <Image
                  src={u.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width:1024px) 55vw, 100vw"
                />
              </div>
              <div className="lg:flex-1">
                <p className="text-[10px] uppercase tracking-widest text-[#d6ac63]">
                  {u.beds} · {u.size}
                </p>
                <h3 className="mt-3 text-3xl font-light text-neutral-900">
                  {u.type}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-500">
                  {u.description}
                </p>
                <ul className="mt-6 flex flex-col gap-2">
                  {u.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-700">
                      <span className="h-px w-4 shrink-0 bg-[#d6ac63]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/reserve"
                  className="mt-8 inline-flex border border-neutral-900 px-8 py-3 text-xs uppercase tracking-widest text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
                >
                  Request Information
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Amenities */}
    <section className="mx-auto max-w-8xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Owner Benefits
      </p>
      <h2 className="mt-3 text-4xl font-light text-neutral-900">
        Life at the Estate
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {amenities.map((a) => (
          <div key={a} className="flex items-start gap-3 border-t border-neutral-200 pt-5">
            <span className="mt-1 h-px w-4 shrink-0 bg-[#d6ac63]" />
            <p className="text-sm text-neutral-700">{a}</p>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-neutral-900 py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10 text-center">
        <p className="text-[10px] uppercase tracking-widest text-[#d6ac63]">
          By Appointment Only
        </p>
        <h2 className="mt-4 text-4xl font-light text-white lg:text-5xl">
          Schedule a Private Viewing
        </h2>
        <p className="mt-5 mx-auto max-w-xl text-sm leading-relaxed text-white/50">
          Residences are available by private appointment. Contact our estate
          team to arrange a viewing and receive a full ownership prospectus.
        </p>
        <Link
          href="/reserve"
          className="mt-10 inline-flex border border-white px-10 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-neutral-900"
        >
          Request a Viewing
        </Link>
      </div>
    </section>
  </MainLayout>
);

export default ResidencesPage;
