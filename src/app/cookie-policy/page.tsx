import MainLayout from "@/shared/mainLayout";

const sections = [
  {
    title: "What Are Cookies",
    body: "Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences and understand how you interact with content.",
  },
  {
    title: "Cookies We Use",
    body: "We use strictly necessary cookies to ensure the website functions correctly, and analytics cookies (via anonymised data) to understand aggregate usage patterns. We do not use advertising or tracking cookies.",
  },
  {
    title: "Essential Cookies",
    body: "These cookies are required for the website to operate. They include session management and security cookies. They cannot be disabled without significantly impacting your experience.",
  },
  {
    title: "Analytics Cookies",
    body: "With your consent, we use anonymised analytics to understand page performance and visitor behaviour. No personally identifiable information is collected through these cookies.",
  },
  {
    title: "Managing Cookies",
    body: "You can control cookie preferences through your browser settings. Most browsers allow you to refuse or delete cookies. Note that disabling cookies may affect the functionality of certain features on our website.",
  },
];

const CookiePolicyPage = () => (
  <MainLayout>
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-10">
      <p className="text-[10px] uppercase tracking-widest text-neutral-400">
        Legal
      </p>
      <h1 className="mt-3 text-4xl font-light text-neutral-900 lg:text-5xl">
        Cookie Policy
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-neutral-500">
        Last updated: January 2025. This policy explains how Fauzan Resorts LLC
        uses cookies and similar technologies on this website.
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

export default CookiePolicyPage;
