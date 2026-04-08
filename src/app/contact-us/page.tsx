"use client";

import { useState } from "react";
import MainLayout from "@/shared/mainLayout";

const ContactUs = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up form submission
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <section className="bg-white pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-[#d6ac63]">
              Fauzan Shore Club
            </p>
            <h1 className="mt-4 text-4xl font-light text-black sm:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="mt-6 text-base leading-relaxed text-gray-600 max-w-xl mx-auto">
              Inquire about hosting your wedding, corporate retreat, brand
              activation, or private event at Fauzan Shore Club.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-light text-black sm:text-3xl">
                Request Information
              </h2>
              <div className="mt-3 w-12 h-px bg-[#d6ac63]" />

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      className="w-full border-b border-gray-300 bg-transparent py-2.5 text-sm text-black placeholder-gray-400 focus:border-[#d6ac63] focus:outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      className="w-full border-b border-gray-300 bg-transparent py-2.5 text-sm text-black placeholder-gray-400 focus:border-[#d6ac63] focus:outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-gray-300 bg-transparent py-2.5 text-sm text-black placeholder-gray-400 focus:border-[#d6ac63] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 bg-transparent py-2.5 text-sm text-black placeholder-gray-400 focus:border-[#d6ac63] focus:outline-none transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                    I&apos;m Interested In
                  </label>
                  <select
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 bg-transparent py-2.5 text-sm text-black focus:border-[#d6ac63] focus:outline-none transition-colors appearance-none"
                  >
                    <option value="">Select an option</option>
                    <option value="wedding">Weddings &amp; Celebrations</option>
                    <option value="corporate">Corporate Retreats</option>
                    <option value="brand">Brand Activations</option>
                    <option value="private">Private Events</option>
                    <option value="film">Film &amp; Production</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full border-b border-gray-300 bg-transparent py-2.5 text-sm text-black placeholder-gray-400 focus:border-[#d6ac63] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us what you're looking for..."
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#d6ac63] text-white hover:bg-[#d6ac63]/25 px-12 py-4 text-sm uppercase font-medium transition-colors w-full sm:w-auto"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-light text-black sm:text-3xl">
                Get In Touch
              </h2>
              <div className="mt-3 w-12 h-px bg-[#d6ac63]" />

              <div className="mt-8 space-y-8">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="shrink-0 mt-0.5 text-[#d6ac63]">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      Estate Location
                    </p>
                    <p className="mt-1.5 text-sm text-black leading-relaxed">
                      Fauzan Shore Club
                      <br />
                      Wall Township, New Jersey
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="shrink-0 mt-0.5 text-[#d6ac63]">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      Phone
                    </p>
                    <a
                      href="tel:+19546655757"
                      className="mt-1.5 text-sm text-black hover:text-[#d6ac63] transition-colors inline-block"
                    >
                      +1 (954) 665-5757
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="shrink-0 mt-0.5 text-[#d6ac63]">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      Email
                    </p>
                    <a
                      href="mailto:info@rutoisrealty.com"
                      className="mt-1.5 text-sm text-black hover:text-[#d6ac63] transition-colors inline-block"
                    >
                      info@rutoisrealty.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="shrink-0 mt-0.5 text-[#d6ac63]">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      Hours
                    </p>
                    <p className="mt-1.5 text-sm text-black leading-relaxed">
                      Monday – Friday: 9:00 AM – 6:00 PM
                      <br />
                      Saturday: 10:00 AM – 4:00 PM
                      <br />
                      Sunday: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="mx-2">
        <iframe
          title="Rutois International Realty Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.614!2d-80.3217!3d26.0226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9a91e0e7e4c1d%3A0x0!2s9710+Stirling+Rd+%23109%2C+Hollywood%2C+FL+33024!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
          className="w-full h-100 sm:h-125 border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* Bottom Spacer */}
      <div className="h-2" />
    </MainLayout>
  );
};

export default ContactUs;
