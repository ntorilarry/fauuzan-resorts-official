"use client";

import { useState } from "react";
import Image from "next/image";
import MainLayout from "@/shared/mainLayout";

const inputClass =
  "w-full border-b border-neutral-300 bg-transparent pb-2 pt-1 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900";
const labelClass = "text-[10px] uppercase tracking-widest text-neutral-400";

const Field = ({
  label,
  type = "text",
  children,
}: {
  label: string;
  type?: string;
  children?: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className={labelClass}>{label}</label>
    {children ?? <input type={type} className={inputClass} />}
  </div>
);

const ReservePage = () => {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <MainLayout>
      <section className="flex min-h-[90vh] flex-col lg:flex-row">

        {/* Left — image panel */}
        <div className="relative hidden lg:block lg:w-[40%]">
          <Image
            src="https://images.unsplash.com/photo-1540541338537-6949e5a7c70c?w=1200&q=80"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="40vw"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 flex flex-col justify-end px-12 pb-16">
            <p className="text-[10px] uppercase tracking-widest text-white/55">
              Fauzan Resorts
            </p>
            <h2 className="mt-4 max-w-xs text-4xl font-light leading-snug text-white">
              Reserve Your Date
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Complete the form and a member of our estate team will respond
              within 24 hours with availability and a bespoke proposal.
            </p>
            <div className="mt-8 flex flex-col gap-3 border-t border-white/20 pt-8">
              {[
                ["Jersey Riviera", "Wall Township, New Jersey"],
                ["Country Club", "Atlanta, Georgia"],
              ].map(([name, loc]) => (
                <div key={name}>
                  <p className="text-xs font-medium text-white/80">{name}</p>
                  <p className="text-[10px] text-white/50">{loc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — form panel */}
        <div className="flex flex-1 flex-col justify-center bg-[#f3efe6] px-8 py-16 sm:px-12 lg:px-14 xl:px-20">
          {submitted ? (
            <div className="max-w-md">
              <p className="text-[10px] uppercase tracking-widest text-[#d6ac63]">
                Request Received
              </p>
              <h2 className="mt-4 text-4xl font-light text-neutral-900">
                Thank You
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-500">
                Your reservation request has been received. A member of our
                estate team will be in touch within 24 hours with availability
                and a tailored proposal.
              </p>
            </div>
          ) : (
            <>
              <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                Private Reservation
              </p>
              <h1 className="mt-4 text-4xl font-light text-neutral-900 lg:text-5xl">
                Reserve an Experience
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
                Fill in the details below and our team will craft a bespoke
                proposal for your event, retreat, or stay.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-10 w-full max-w-lg space-y-7"
              >
                {/* Name */}
                <div className="grid grid-cols-2 gap-6">
                  <Field label="First Name" />
                  <Field label="Last Name" />
                </div>

                <Field label="Email" type="email" />
                <Field label="Phone" type="tel" />

                {/* Property */}
                <Field label="Preferred Estate">
                  <select className={`${inputClass} cursor-pointer`}>
                    <option value="">Select a property</option>
                    <option>Fauzan Jersey Riviera — New Jersey</option>
                    <option>Fauzan Country Club — Atlanta</option>
                    <option>No preference</option>
                  </select>
                </Field>

                {/* Event type */}
                <Field label="Type of Experience">
                  <select className={`${inputClass} cursor-pointer`}>
                    <option value="">Select an experience</option>
                    <option>Wedding &amp; Celebration</option>
                    <option>Corporate Retreat</option>
                    <option>Film &amp; Media Production</option>
                    <option>Brand Collaboration &amp; Activation</option>
                    <option>Private Dining</option>
                    <option>Wellness Retreat</option>
                    <option>Private Golf</option>
                    <option>Recreation &amp; Leisure</option>
                    <option>Residence Enquiry</option>
                    <option>Other</option>
                  </select>
                </Field>

                <div className="grid grid-cols-2 gap-6">
                  <Field label="Preferred Date" type="date" />
                  <Field label="Number of Guests" type="number" />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className={labelClass}>Special Requests or Details</label>
                  <textarea
                    rows={4}
                    className="w-full resize-none border-b border-neutral-300 bg-transparent pb-2 pt-1 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900"
                  />
                </div>

                {/* Consent */}
                <label className="flex cursor-pointer items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={agreed}
                    onClick={() => setAgreed((v) => !v)}
                    className={`mt-0.5 h-4 w-4 shrink-0 border transition-colors ${
                      agreed
                        ? "border-neutral-900 bg-neutral-900"
                        : "border-neutral-400 bg-transparent"
                    }`}
                  >
                    {agreed && (
                      <svg
                        viewBox="0 0 12 12"
                        className="h-full w-full p-0.5 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <polyline points="1.5,6 5,9.5 10.5,2" />
                      </svg>
                    )}
                  </button>
                  <span className="text-[10px] leading-relaxed text-neutral-400">
                    I agree to be contacted by Fauzan Resorts LLC regarding my
                    reservation request. Message and data rates may apply. I
                    understand that consent is not required to make a booking.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-neutral-900 px-8 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#d6ac63]"
                >
                  Submit Reservation Request
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default ReservePage;
