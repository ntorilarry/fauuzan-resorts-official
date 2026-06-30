import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const moreInfoLinks = [
  { name: "About Fauzan Resorts", href: "/about" },
  { name: "Exclusive Offers", href: "/exclusive-offers" },
  { name: "Residences", href: "/residences" },
  { name: "Privacy Notice", href: "/privacy-notice" },
  { name: "Cookie Policy", href: "/cookie-policy" },
  { name: "Legal Notice", href: "/legal-notice" },
];

const properties = [
  { name: "Fauzan Jersey Riviera", href: "/fauzan-jersey-riviera" },
  { name: "Fauzan Country Club", href: "/fauzan-country-club" },
];

const experiences = [
  { name: "Wedding and Celebration", href: "/wedding-celebration" },
  { name: "Corporate Retreat", href: "/corporate-retreat" },
  { name: "Film and Media Productions", href: "/film-media" },
  { name: "Brand Collaboration and Activation", href: "/brand-collaboration-activation" },
  { name: "Dining", href: "/dining" },
  { name: "Wellness", href: "/wellness" },
  { name: "Private Golf", href: "/private-golf" },
  { name: "Recreation", href: "/recreation" },
];

const Footer = () => {
  return (
    <footer className="bg-[#f3efe6]">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">

        {/* Main columns */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">

          {/* Column 1 — More information */}
          <div>
            <p className="mb-6 text-sm font-medium tracking-wide text-neutral-900">
              More information
            </p>
            <nav className="flex flex-col gap-3">
              {moreInfoLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <Link href="/#contact" className="mt-8 inline-block">
              <span className="border border-neutral-400 px-6 py-3 text-xs uppercase tracking-widest text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white">
                Contact Us
              </span>
            </Link>
          </div>

          {/* Column 2 — Properties */}
          <div>
            <p className="mb-6 text-sm font-medium tracking-wide text-neutral-900">
              Properties
            </p>
            <nav className="flex flex-col gap-3">
              {properties.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3 — Experiences */}
          <div>
            <p className="mb-6 text-sm font-medium tracking-wide text-neutral-900">
              Experiences
            </p>
            <nav className="flex flex-col gap-3">
              {experiences.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 4 — Social */}
          <div>
            <p className="mb-6 text-sm font-medium tracking-wide text-neutral-900">
              Follow Us
            </p>
            <div className="flex flex-col gap-4">
              {[
                { label: "Facebook", href: "https://www.facebook.com/share/1asG6w8iHc/?mibextid=wwXIfr", Icon: FaFacebook },
                { label: "Instagram", href: "https://www.instagram.com/fauzanresorts?igsh=bHE4NzB5dnRlbnQ2", Icon: FaInstagram },
                { label: "Youtube", href: "https://youtube.com/@fauzanresorts?si=NZCUBpTRi7EW8fA6", Icon: FaYoutube },
              ].map(({ label, href, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-neutral-300" />

        {/* Bottom bar */}
        <div className="flex flex-col items-start gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/">
            <Image
              src="/logo/logo_main.png"
              alt="Fauzan Shore Club"
              width={80}
              height={80}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <p className="text-xs text-neutral-400">
            &copy; {new Date().getFullYear()} Fauzan Shore Club. All rights
            reserved. Wall Township, New Jersey.
          </p>

          <p className="max-w-sm text-[10px] leading-relaxed text-neutral-400 sm:text-right">
            All event spaces and amenities described are subject to availability.
            Images may represent artistic renderings of the property.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
