"use client";

import Link from "next/link";

const InquiryCta = () => (
  <section className="bg-[#F3EEE7] py-20 lg:py-28">
    <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10 text-center">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Begin the Conversation
      </p>
      <h2 className="mt-4 text-4xl font-light text-neutral-900 lg:text-5xl">
        Ready to Plan Your Experience?
      </h2>
      <p className="mt-5 mx-auto max-w-xl text-sm leading-relaxed text-neutral-500">
        Our estate team is available to discuss your vision, answer questions,
        and tailor every detail to your requirements.
      </p>
      <Link
        href="/reserve"
        className="mt-10 inline-flex border border-neutral-900 px-10 py-4 text-xs uppercase tracking-widest text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
      >
        Make an Enquiry
      </Link>
    </div>
  </section>
);

export default InquiryCta;
