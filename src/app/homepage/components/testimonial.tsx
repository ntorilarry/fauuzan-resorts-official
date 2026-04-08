import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Luxury Weddings",
    category: "WEDDINGS & CELEBRATIONS",
    quote:
      "From multi-day wedding weekends and destination celebrations to luxury cultural weddings and intimate micro weddings, Fauzan Shore Club offers multiple ceremony and reception locations across 23 private acres — with capacity for up to 500 guests for large-format tent celebrations.",
  },
  {
    id: 2,
    name: "Private Events & Retreats",
    category: "CORPORATE & PRIVATE",
    quote:
      "The estate provides an ideal setting for corporate retreats, private dinners, luxury retreats, and membership experiences. With indoor spaces for 150–200 guests and outdoor capacity for 300–500, every event is fully customizable within a private, gated environment.",
  },
  {
    id: 3,
    name: "Brand Partnerships",
    category: "ACTIVATIONS & EXPERIENCES",
    quote:
      "Fauzan Shore Club offers brands a private luxury estate environment for immersive experiences, product launches, and experiential activations. From spa building residencies and golf course showcases to poolside lifestyle content — designed for premium storytelling and elevated engagement.",
  },
];

const TestimonialCard = ({ name, category, quote }) => (
  <div className="overflow-hidden bg-white rounded-md">
    <div className="px-5 py-6">
      <div className="flex items-center justify-between">
        <div className="min-w-0 ">
          <p className="text-lg font-medium mb-2 text-black truncate">{name}</p>
          <p className="text-sm  text-[#d6ac63] truncate">{category}</p>
        </div>
      </div>
      <blockquote className="mt-5">
        <p className="text-sm leading-6 text-gray-800">
          {quote}
          <span className="block text-sky-500">{}</span>
        </p>
      </blockquote>
    </div>
  </div>
);

// Section Header Component

// Main Component
const TestimonialsSection = () => {
  return (
    <section className="py-10 bg-[#faf4f0] sm:py-16">
      <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl lg:text-5xl">
            Ideal Experiences
          </h2>
          <p className="text-center font-medium uppercase mx-auto mt-4 text-lg text-gray-600">
            Weddings &middot; Events &middot; Activations
          </p>
          <p className="max-w-2xl mx-auto mt-4 text-sm leading-relaxed text-gray-600">
            Fauzan Shore Club is where luxury brands, discerning couples, and
            visionary hosts create unforgettable experiences in a private estate
            setting designed for exclusivity, creativity, and elevated engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 px-4 mt-12 sm:px-0  lg:grid-cols-3 sm:grid-cols-2">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
