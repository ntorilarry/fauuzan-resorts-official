import Image from "next/image";

const FeatureCard = ({ title, description, imgUrl }) => {
  return (
    <div>
      <div className="relative flex items-center justify-center mx-auto">
        <Image
          className="absolute w-20 h-20"
          src={imgUrl}
          alt={title}
          width={100}
          height={100}
        />
      </div>
      <h3 className="mt-14 text-3xl  text-black">{title}</h3>
      <p className="mt-4 text-sm text-gray-600">{description}</p>
    </div>
  );
};

const Values = () => {
  const features = [
    {
      title: "Exclusivity",
      description:
        "A fully private, gated 23-acre estate offering unmatched privacy and seclusion. From the long private driveway to the expansive grounds, every detail ensures your event is entirely yours — an exclusive experience from start to finish.",
      imgUrl:
        "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a27386353f4d1c4c1a4d4d_66b51b22120c288af35213c8_culture_icon.svg",
    },
    {
      title: "Versatility",
      description:
        "Multiple indoor and outdoor event spaces including a main estate lawn, four-hole private golf course, resort-style pool terrace, grand interior hall, and lower level entertainment area — designed to host everything from intimate gatherings to large-scale celebrations.",
      imgUrl:
        "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a27386c5976a8e26123aac_66b51b22120c288af35213cb_creativity_icon.svg",
    },
    {
      title: "Wellness",
      description:
        "A dedicated spa and wellness building, indoor pool, and resort-style outdoor pool offer a complete wellness experience. From spa activations and wellness retreats to relaxation between events, every space is designed to nurture mind, body, and soul.",
      imgUrl:
        "https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a27386478087d2e18739dd_66b51b22120c288af35213c7_wellness_icon.svg",
    },
  ];

  return (
    <section className="py-10 bg-white sm:py-16 lg:py-24">
      <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
        <div className="grid grid-cols-1 gap-12 text-center sm:grid-cols-2 md:grid-cols-3 lg:gap-y-16">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
