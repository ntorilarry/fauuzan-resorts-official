import Image from "next/image";
import Link from "next/link";
import MainLayout from "@/shared/mainLayout";

const featured = {
  label: "Limited Availability",
  title: "The Estate Immersion Package",
  description:
    "An all-inclusive three-night stay at Fauzan Jersey Riviera, complete with a private chef, daily wellness programming, a twilight harbour cruise, and priority access to our event spaces. Available to a maximum of 12 guests.",
  image:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80",
  href: "/reserve",
};

const offers = [
  {
    label: "Corporate",
    title: "Executive Retreat Package",
    description:
      "Two nights for up to 30 executives, including boardroom hire, curated team-building, private dining, and a personal estate concierge.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    href: "/reserve",
  },
  {
    label: "Wedding",
    title: "The Full Buyout Experience",
    description:
      "Exclusive three-day estate buyout covering ceremony, rehearsal dinner, and post-wedding brunch for up to 300 guests.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    href: "/reserve",
  },
  {
    label: "Wellness",
    title: "Renewal Weekend",
    description:
      "Two nights of restorative programming — sunrise yoga, infrared sauna, nutritional meals, and spa treatments tailored to your goals.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    href: "/reserve",
  },
  {
    label: "Golf",
    title: "Private Golf Weekend",
    description:
      "Unlimited rounds on the Country Club championship course, club fitting session, post-round dining, and overnight accommodation.",
    image:
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80",
    href: "/reserve",
  },
  {
    label: "Dining",
    title: "Chef's Table Evening",
    description:
      "An intimate six-course tasting experience at the Estate's private chef's table, with sommelier-curated wine pairings for up to 10 guests.",
    image:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    href: "/reserve",
  },
  {
    label: "Residence",
    title: "Owner Preview Stay",
    description:
      "A complimentary two-night experience in one of our residence suites, exclusively available to prospective buyers during the preview period.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    href: "/reserve",
  },
];

const ExclusiveOffersPage = () => (
  <MainLayout>
    {/* Hero */}
    <section className="relative flex h-[55vh] min-h-[400px] items-end bg-neutral-900">
      <Image
        src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80"
        alt=""
        fill
        priority
        className="object-cover opacity-50"
        sizes="100vw"
      />
      <div className="relative z-10 mx-auto w-full max-w-8xl px-4 pb-14 sm:px-6 lg:px-10">
        <p className="text-[10px] uppercase tracking-widest text-white/50">
          Fauzan Resorts
        </p>
        <h1 className="mt-3 text-5xl font-light text-white lg:text-6xl">
          Exclusive Offers
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
          Curated packages and limited-availability experiences across both
          Fauzan estates. Available by private reservation only.
        </p>
      </div>
    </section>

    {/* Featured offer */}
    <section className="mx-auto max-w-8xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <p className="text-[10px] uppercase tracking-widest text-[#d6ac63]">
        Featured
      </p>
      <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="relative aspect-[16/9] w-full overflow-hidden lg:aspect-auto lg:h-[480px] lg:w-[58%]">
          <Image
            src={featured.image}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width:1024px) 58vw, 100vw"
          />
          <span className="absolute left-5 top-5 bg-[#d6ac63] px-3 py-1 text-[10px] uppercase tracking-widest text-white">
            {featured.label}
          </span>
        </div>
        <div className="lg:flex-1">
          <h2 className="text-4xl font-light text-neutral-900 lg:text-5xl">
            {featured.title}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-neutral-500">
            {featured.description}
          </p>
          <Link
            href={featured.href}
            className="mt-8 inline-flex border border-neutral-900 px-8 py-3 text-xs uppercase tracking-widest text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </section>

    {/* Offers grid */}
    <section className="bg-[#f3efe6] py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
        <p className="text-[10px] uppercase tracking-widest text-neutral-400">
          Current Packages
        </p>
        <h2 className="mt-3 text-4xl font-light text-neutral-900">
          All Offers
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => (
            <Link key={o.title} href={o.href} className="group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={o.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                />
                <span className="absolute left-4 top-4 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-widest text-neutral-700">
                  {o.label}
                </span>
              </div>
              <div className="flex flex-1 flex-col bg-white p-6">
                <h3 className="text-xl font-light text-neutral-900">
                  {o.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-500">
                  {o.description}
                </p>
                <span className="mt-5 text-[10px] uppercase tracking-widest text-neutral-400 transition-colors group-hover:text-neutral-900">
                  Reserve →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-neutral-900 py-20 lg:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10 text-center">
        <p className="text-[10px] uppercase tracking-widest text-[#d6ac63]">
          Bespoke Packages
        </p>
        <h2 className="mt-4 text-4xl font-light text-white lg:text-5xl">
          Don&apos;t See What You Need?
        </h2>
        <p className="mt-5 mx-auto max-w-xl text-sm leading-relaxed text-white/50">
          Our estate team is happy to create a fully custom package tailored to
          your vision, dates, and guest count.
        </p>
        <Link
          href="/reserve"
          className="mt-10 inline-flex border border-white px-10 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-neutral-900"
        >
          Create a Custom Package
        </Link>
      </div>
    </section>
  </MainLayout>
);

export default ExclusiveOffersPage;
