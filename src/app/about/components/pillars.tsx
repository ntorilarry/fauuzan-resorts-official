const pillars = [
  {
    number: "01",
    title: "Absolute Privacy",
    description:
      "Every Fauzan property is a gated, private estate. We host one group at a time — your event, your retreat, your celebration — never shared with strangers.",
  },
  {
    number: "02",
    title: "Intentional Luxury",
    description:
      "We believe luxury is earned through craft and attention, not expense alone. Every detail — from the linen to the lighting — is chosen with deliberate care.",
  },
  {
    number: "03",
    title: "Bespoke Service",
    description:
      "No two Fauzan experiences are identical. Our estate team works closely with each guest to design something that could only ever belong to them.",
  },
  {
    number: "04",
    title: "Enduring Legacy",
    description:
      "We build for the long term. Our estates, our relationships, and our reputation are investments in something that outlasts any single season or trend.",
  },
];

const Pillars = () => (
  <section className="bg-white py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Our Philosophy
      </p>
      <h2 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        The Four Pillars
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p) => (
          <div key={p.number}>
            <p className="text-5xl font-light text-neutral-200">{p.number}</p>
            <h3 className="mt-4 text-xl font-light text-neutral-900">
              {p.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pillars;
