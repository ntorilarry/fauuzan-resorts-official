import Link from "next/link";

const tiers = [
  {
    tier: "Social Membership",
    description: "Full access to the restaurant, spa, pool, and social events. The perfect introduction to the Fauzan lifestyle.",
    perks: ["Dining & bar access", "Spa & wellness", "Pool & recreation", "Social events calendar"],
  },
  {
    tier: "Sports Membership",
    description: "Everything in Social, plus unlimited golf rounds, private caddy service, and access to the pro shop and fitting suite.",
    perks: ["All Social benefits", "Unlimited golf", "Private caddy", "Club fitting & lessons"],
  },
  {
    tier: "Full Estate Membership",
    description: "The complete Fauzan Country Club experience — including private suite access, priority event bookings, and a dedicated concierge.",
    perks: ["All Sports benefits", "Private suite access", "Priority reservations", "Dedicated concierge"],
  },
];

const Membership = () => (
  <section className="bg-white py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        By Invitation
      </p>
      <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        Membership Tiers
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-500">
        Fauzan Country Club membership is limited to ensure an experience of
        enduring exclusivity. Enquire to learn about current availability.
      </p>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.tier} className="flex flex-col border border-neutral-200 p-8">
            <h3 className="text-xl font-light text-neutral-900">{t.tier}</h3>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-500">
              {t.description}
            </p>
            <ul className="mt-6 flex flex-col gap-3 border-t border-neutral-100 pt-6">
              {t.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-sm text-neutral-700">
                  <span className="h-px w-4 shrink-0 bg-[#d6ac63]" />
                  {perk}
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className="mt-8 inline-flex items-center justify-center border border-neutral-300 px-6 py-3 text-xs uppercase tracking-widest text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
            >
              Enquire
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Membership;
