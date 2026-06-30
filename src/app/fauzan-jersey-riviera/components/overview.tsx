const stats = [
  { value: "23", label: "Private Acres" },
  { value: "500+", label: "Guest Capacity" },
  { value: "6+", label: "Distinct Venues" },
  { value: "1", label: "Event at a Time" },
];

const Overview = () => (
  <section className="py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
        <div className="lg:w-1/2">
          <p className="text-[10px] uppercase tracking-widest text-neutral-400">
            The Estate
          </p>
          <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
            Where the Shore Meets Splendour
          </h2>
          <p className="mt-6 text-base leading-relaxed text-neutral-500">
            The Fauzan Jersey Riviera is a singular estate — twenty-three acres
            of private oceanfront land in Wall Township, New Jersey. Originally
            conceived as a private family retreat, the property has been
            meticulously cultivated into the East Coast's premier private event
            and retreat destination.
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-500">
            Here, the estate lawns stretch to the shoreline, the beach club is
            exclusively yours, and a dedicated team of professionals ensures
            that every moment unfolds with effortless precision. This is not a
            hotel — it is a private world, reserved entirely for you.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-neutral-200 pt-10">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-light text-neutral-900">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-neutral-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2">
          <ul className="flex flex-col divide-y divide-neutral-200">
            {[
              ["Main Estate Lawn", "Outdoor · 500+ guests"],
              ["Grand Ballroom", "Indoor · 200 guests"],
              ["Oceanfront Terrace", "Outdoor · 150 guests"],
              ["Private Beach Club", "Outdoor · 300 guests"],
              ["Garden Pavilion", "Outdoor · 120 guests"],
              ["Private Boardroom", "Indoor · 30 guests"],
            ].map(([name, detail]) => (
              <li key={name} className="flex items-center justify-between py-5">
                <span className="text-sm font-light text-neutral-900">{name}</span>
                <span className="text-xs uppercase tracking-widest text-neutral-400">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Overview;
