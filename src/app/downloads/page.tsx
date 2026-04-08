"use client";

import MainLayout from "@/shared/mainLayout";

interface DownloadItem {
  title: string;
  description: string;
  fileType: string;
  fileSize: string;
  href: string;
}

const downloads: DownloadItem[] = [
  {
    title: "Weddings Brochure",
    description:
      "Luxury weddings, destination celebrations, and multi-day wedding experiences at Fauzan Shore Club.",
    fileType: "PDF",
    fileSize: "18.5 MB",
    href: "#",
  },
  {
    title: "Property & Brand Brochure",
    description:
      "A comprehensive overview of the estate, event spaces, amenities, and ideal uses for Fauzan Shore Club.",
    fileType: "PDF",
    fileSize: "16.2 MB",
    href: "#",
  },
  {
    title: "Brand Partnerships Brochure",
    description:
      "Brand activations, product launches, and experiential marketing opportunities at the estate.",
    fileType: "PDF",
    fileSize: "9.8 MB",
    href: "#",
  },
  {
    title: "Factsheet",
    description:
      "Key details about Fauzan Shore Club including location, capacity, amenities, and specifications.",
    fileType: "PDF",
    fileSize: "2.4 MB",
    href: "#",
  },
  {
    title: "Location Map",
    description:
      "Explore Wall Township, proximity to the Jersey Shore, NYC, Philadelphia, and private airports.",
    fileType: "PDF",
    fileSize: "3.1 MB",
    href: "#",
  },
];

const DownloadIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
    />
  </svg>
);

const FileIcon = () => (
  <svg
    className="w-8 h-8 text-[#d6ac63]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
    />
  </svg>
);

const Downloads = () => {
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
              Downloads
            </h1>
            <p className="mt-6 text-base leading-relaxed text-gray-600 max-w-xl mx-auto">
              Access brochures, event space details, and essential documents to
              explore everything Fauzan Shore Club has to offer.
            </p>
          </div>
        </div>
      </section>

      {/* Downloads List */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="px-4 mx-auto max-w-3xl sm:px-6">
          <div className="divide-y divide-gray-200">
            {downloads.map((item) => (
              <a
                key={item.title}
                href={item.href}
                download
                className="group flex items-start gap-5 py-8 transition-colors"
              >
                {/* File Icon */}
                <div className="shrink-0 mt-1">
                  <FileIcon />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg text-black group-hover:text-[#d6ac63] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                  <p className="mt-2 text-xs text-gray-400 uppercase tracking-wider">
                    {item.fileType} &middot; {item.fileSize}
                  </p>
                </div>

                {/* Download Button */}
                <div className="shrink-0 mt-1 text-gray-300 group-hover:text-[#d6ac63] transition-colors">
                  <DownloadIcon />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div
        className="relative py-24 sm:py-32 bg-black bg-cover bg-center mx-2 mb-2"
        style={{
          backgroundImage:
            "linear-gradient(#21362bb3, #21362bb3), url(https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a272adef8af4e05239afa0_66b51b22120c288af3521394_faena_background.jpg)",
          backgroundPosition: "0 0, 50% 0",
          backgroundSize: "auto, cover",
        }}
      >
        <div className="relative">
          <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl text-white font-light sm:text-4xl lg:text-5xl">
                Need More Information?
              </h2>
              <p className="mt-5 text-sm leading-6 font-normal text-white text-opacity-70">
                Our team is ready to answer any questions and provide additional
                materials tailored to your needs.
              </p>
              <a
                href="/contact-us"
                className="inline-block bg-[#d6ac63] mt-8 text-white hover:bg-[#d6ac63]/25 px-12 py-4 text-sm uppercase font-medium transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Downloads;
