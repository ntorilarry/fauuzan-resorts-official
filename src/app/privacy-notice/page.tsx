import MainLayout from "@/shared/mainLayout";
import Link from "next/link";

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly to us when you submit an inquiry, contact us, or request information about our estates and services. This may include your name, email address, phone number, and message content.",
  },
  {
    title: "How We Use Your Information",
    body: "Information collected is used solely to respond to your inquiries, schedule estate tours, process event bookings, and communicate relevant updates about Fauzan Resorts. We do not sell or share your personal information with third parties for marketing purposes.",
  },
  {
    title: "Data Security",
    body: "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. All data is stored securely and accessed only by authorised personnel.",
  },
  {
    title: "Cookies",
    body: "Our website uses essential cookies to ensure proper functionality. We may use analytics cookies to understand how visitors interact with our site. You may disable cookies through your browser settings, though this may affect your experience.",
  },
  {
    title: "Your Rights",
    body: "You have the right to access, correct, or request deletion of your personal information at any time. To exercise these rights or ask questions about our privacy practices, please contact us directly.",
  },
  {
    title: "Contact",
    body: "For any privacy-related enquiries, please contact our estate team through the enquiry form on our website or reach out directly via the contact details provided.",
  },
];

const PrivacyNoticePage = () => (
  <MainLayout>
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        Privacy Notice
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-neutral-500">
        Last updated: January 2025. Fauzan Resorts LLC is committed to
        protecting your privacy and handling your personal information with care.
      </p>

      <div className="mt-14 flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-xl font-light text-neutral-900">{s.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 border-t border-neutral-200 pt-10">
        <Link
          href="/#contact"
          className="inline-flex border border-neutral-900 px-8 py-3 text-xs uppercase tracking-widest text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          Contact Us
        </Link>
      </div>
    </div>
  </MainLayout>
);

export default PrivacyNoticePage;
