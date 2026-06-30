import MainLayout from "@/shared/mainLayout";

const sections = [
  {
    title: "Company Information",
    body: "This website is operated by Fauzan Resorts LLC, a private limited company registered in the United States. Our registered address is Wall Township, New Jersey.",
  },
  {
    title: "Intellectual Property",
    body: "All content on this website — including text, photography, video, design, and branding — is the exclusive property of Fauzan Resorts LLC and may not be reproduced, distributed, or used without express written permission.",
  },
  {
    title: "Accuracy of Information",
    body: "We endeavour to keep all information on this website accurate and up to date. However, estate details, availability, capacities, and pricing are subject to change without notice. All bookings and arrangements are confirmed only through written agreement.",
  },
  {
    title: "Limitation of Liability",
    body: "Fauzan Resorts LLC shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on any information presented herein.",
  },
  {
    title: "Third-Party Links",
    body: "This website may contain links to third-party websites. Fauzan Resorts LLC is not responsible for the content, privacy practices, or accuracy of any linked external sites.",
  },
  {
    title: "Governing Law",
    body: "These terms are governed by and construed in accordance with the laws of the State of New Jersey, United States. Any disputes shall be subject to the exclusive jurisdiction of the courts of New Jersey.",
  },
];

const LegalNoticePage = () => (
  <MainLayout>
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        Legal Notice
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-neutral-500">
        Last updated: January 2025. Please read the following legal information
        regarding the use of this website and our services.
      </p>

      <div className="mt-14 flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-xl font-light text-neutral-900">{s.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </MainLayout>
);

export default LegalNoticePage;
