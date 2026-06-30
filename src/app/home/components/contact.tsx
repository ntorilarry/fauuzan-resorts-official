"use client";

import { useState } from "react";
import Image from "next/image";

const inputClass =
  "w-full border-b border-neutral-300 bg-transparent pb-2 pt-1 text-sm text-neutral-900 outline-none transition-colors placeholder:text-transparent focus:border-neutral-900";

const labelClass =
  "text-[10px] uppercase tracking-widest text-neutral-400";

const Field = ({
  label,
  type = "text",
}: {
  label: string;
  type?: string;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className={labelClass}>{label}</label>
    <input type={type} className={inputClass} />
  </div>
);

const Contact = () => {
  const [agreed, setAgreed] = useState(false);

  return (
    <section id="contact" className="flex min-h-[90vh] flex-col lg:flex-row">

      {/* Left — image panel */}
      <div className="relative hidden lg:block lg:w-[42%]">
        <Image
          src="https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/6979327a30ea3a52c606eb41_Faena%20Residences%20Miami_Terrace_Day-p-1600.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="42vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col justify-end px-12 pb-16">
          <p className="text-[10px] uppercase tracking-widest text-white/55">
            Wall Township, New Jersey
          </p>
          <h2 className="mt-4 max-w-xs text-4xl font-light leading-snug text-white">
            A private estate unlike any other.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            23 acres of oceanfront grounds, available exclusively for your
            celebration.
          </p>
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex flex-1 flex-col justify-center bg-[#f3efe6] px-8 py-16 sm:px-12 lg:px-14 xl:px-20">
        <p className="text-[10px] uppercase tracking-widest text-neutral-400">
          Private Inquiry
        </p>
        <h2 className="mt-4 text-3xl font-light text-neutral-900 lg:text-4xl">
          Begin Your Journey
        </h2>
        <h3 className="mt-4 max-w-md text-base leading-relaxed text-neutral-500">
          To request access or learn more about Fauzan Shore Club, submit a
          private inquiry below and a member of our team will be in touch.
        </h3>

        <form
          className="mt-10 w-full max-w-lg space-y-7"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-2 gap-6">
            <Field label="First Name" />
            <Field label="Last Name" />
          </div>

          <Field label="Email" type="email" />
          <Field label="Phone" type="tel" />
          <Field label="City" />

          <div className="flex flex-col gap-1.5">
            <label className={labelClass}>Message</label>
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
                <svg viewBox="0 0 12 12" className="h-full w-full p-0.5 text-white" fill="none" stroke="currentColor" strokeWidth={2}>
                  <polyline points="1.5,6 5,9.5 10.5,2" />
                </svg>
              )}
            </button>
            <span className="text-[10px] leading-relaxed text-neutral-400">
              I agree to receive calls, text messages, and emails from Fauzan
              LLC regarding my inquiry, services, promotions, and related
              business communications. Message and data rates may apply. Reply
              STOP to opt out. Consent is not required to purchase goods or
              services.
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-neutral-900 px-8 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#d6ac63]"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
