"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiChevronRight, HiX } from "react-icons/hi";

type MenuOverlayProps = {
  onClose: () => void;
};

type Promo = {
  title: string;
  highlight: string;
  description: string;
  image: string;
};

type SubmenuItem = {
  name: string;
  href: string;
  promo?: Promo;
  venues?: string[];
};

type NavItem =
  | { type: "link"; name: string; href: string }
  | { type: "submenu"; name: string; items: SubmenuItem[]; displayInPanel?: true };

const propertiesSubmenu: SubmenuItem[] = [
  {
    name: "Fauzan Jersey Riviera",
    href: "/fauzan-jersey-riviera",
    promo: {
      title: "Fauzan Jersey Riviera",
      highlight: "Coastal Luxury · New Jersey",
      description:
        "An intimate shoreline sanctuary where transformative luxury meets the timeless rhythm of the Atlantic. Curated residences, signature dining, and a private beach club await.",
      image:
        "https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/804eb77a-3243-4693-8bac-b4c6e3ead3d3_es3jx7.jpg",
    },
  },
  {
    name: "Fauzan Country Club",
    href: "/fauzan-country-club",
    promo: {
      title: "Fauzan Country Club",
      highlight: "Private Retreat · Atlanta",
      description:
        "A private retreat for those who appreciate the finer rhythms of life. Championship grounds, signature dining, and an elevated members' lifestyle — built around community and discretion.",
      image:
        "https://res.cloudinary.com/djmddrfv2/image/upload/v1780096425/e515bb80-bd56-4df4-b620-3fb5eb36c4b1_zm3ry0.jpg",
    },
  },
];

const experienceSubmenu: SubmenuItem[] = [
  { name: "Wedding and Celebration",         href: "/wedding-celebration" },
  { name: "Corporate Retreat",               href: "/corporate-retreat" },
  { name: "Film and Media Productions",      href: "/film-media" },
  { name: "Brand Collaboration & Activation",href: "/brand-collaboration-activation" },
  { name: "Dining",                          href: "/dining" },
  { name: "Wellness",                        href: "/wellness" },
  { name: "Private Golf",                    href: "/private-golf" },
  { name: "Recreation",                      href: "/recreation" },
];

const navItems: NavItem[] = [
  { type: "submenu", name: "Properties",   items: propertiesSubmenu },
  { type: "submenu", name: "Experiences",  items: experienceSubmenu, displayInPanel: true },
  { type: "link",    name: "Exclusive Offers", href: "/exclusive-offers" },
  { type: "link",    name: "Residences",   href: "/residences" },
  { type: "link",    name: "Contact Us",   href: "/#contact" },
];

const planLinks = [
  { name: "Schedule a Private Tour", href: "/contact-us" },
  { name: "View Event Spaces", href: "/floor-plans" },
  { name: "Download Brochure", href: "/downloads" },
];

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2, delay: 0.1 } },
};

const panelVariants = {
  hidden: { x: "-100%" },
  visible: {
    x: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    x: "-100%",
    transition: { duration: 0.35, ease: [0.7, 0, 0.84, 0] as const },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const MenuOverlay = ({ onClose }: MenuOverlayProps) => {
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [activeSubmenuItem, setActiveSubmenuItem] =
    useState<SubmenuItem | null>(null);

  const toggleSubmenu = (item: Extract<NavItem, { type: "submenu" }>) => {
    if (activeSubmenu === item.name) {
      setActiveSubmenu(null);
      setActiveSubmenuItem(null);
    } else {
      setActiveSubmenu(item.name);
      setActiveSubmenuItem(item.items[0]);
    }
  };

  const activeNavItem = navItems.find(
    (item): item is Extract<NavItem, { type: "submenu" }> =>
      item.type === "submenu" && item.name === activeSubmenu,
  );

  return (
    <motion.div
      className="fixed inset-0 z-[60]"
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div
        className={`relative flex h-full w-full flex-col overflow-y-auto lg:flex-row lg:overflow-visible ${
          activeSubmenu && !activeNavItem?.displayInPanel
            ? "lg:w-[80%]"
            : "lg:w-[58%]"
        }`}
        variants={panelVariants}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="absolute right-6 top-6 z-10 text-neutral-800 transition-colors hover:text-neutral-500 lg:right-10 lg:top-10"
        >
          <HiX className="h-7 w-7" />
        </button>

        <div className="flex w-full shrink-0 flex-col bg-white px-8 pt-8 pb-12 sm:px-12 lg:w-[28%] lg:px-16 lg:py-16">
          <Link href="/" onClick={onClose} className="inline-block">
            <Image
              src="/logo/logo_main.png"
              alt="Fauzan Shore Club Logo"
              width={100}
              height={100}
              className="h-14 w-auto object-contain"
            />
          </Link>

          <motion.nav
            className="mt-16 flex flex-col gap-5 lg:mt-24"
            variants={listVariants}
            initial="hidden"
            animate="visible"
          >
            {navItems.map((item) => {
              const isDimmed =
                activeSubmenu !== null &&
                !(item.type === "submenu" && item.name === activeSubmenu);

              return item.type === "link" ? (
                <motion.div key={item.href} variants={itemVariants}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`group inline-flex items-center text-xl font-light transition-colors hover:text-[#d6ac63] ${
                      isDimmed ? "text-neutral-400" : "text-neutral-900"
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ) : (
                <motion.div key={item.name} variants={itemVariants}>
                  <button
                    type="button"
                    onClick={() => toggleSubmenu(item)}
                    className={`group inline-flex w-full items-center justify-between gap-6 text-xl font-light transition-colors hover:text-[#d6ac63] ${
                      isDimmed ? "text-neutral-400" : "text-neutral-900"
                    }`}
                  >
                    {item.name}
                    <HiChevronRight className="h-5 w-5 shrink-0" />
                  </button>
                </motion.div>
              );
            })}
          </motion.nav>
        </div>

        {activeSubmenu && !activeNavItem?.displayInPanel && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex w-full shrink-0 flex-col border-t border-neutral-200 bg-white px-8 pt-8 pb-12 sm:px-12 lg:w-[24%] lg:border-l lg:border-t-0 lg:px-12 lg:py-16"
          >
            <nav className="flex flex-col gap-5">
              {activeNavItem?.items.map((sub) => (
                <button
                  key={sub.name}
                  type="button"
                  onClick={() => setActiveSubmenuItem(sub)}
                  className={`group inline-flex items-center justify-between gap-6 text-left text-lg font-light transition-colors hover:text-[#d6ac63] ${
                    activeSubmenuItem?.name === sub.name
                      ? "text-neutral-900 underline underline-offset-4"
                      : "text-neutral-500"
                  }`}
                >
                  {sub.name}
                  {sub.venues && (
                    <HiChevronRight className="h-4 w-4 shrink-0" />
                  )}
                </button>
              ))}
            </nav>
          </motion.div>
        )}

        <div className="flex w-full flex-1 flex-col justify-center bg-[#f3efe6] px-8 py-12 sm:px-12 lg:px-16">
          {activeNavItem?.displayInPanel ? (
            <motion.div
              key={activeNavItem.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm uppercase tracking-widest text-neutral-500">
                Experiences
              </p>
              <div className="mt-6 flex max-w-md flex-col gap-3">
                {activeNavItem.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className="border border-neutral-300 px-6 py-4 text-center text-sm text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          ) : activeSubmenuItem?.venues ? (
            <motion.div
              key={activeSubmenuItem.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-md"
            >
              <p className="text-sm text-neutral-500">Discover venues in…</p>
              <div className="mt-6 flex flex-col gap-3">
                {activeSubmenuItem.venues.map((venue) => (
                  <Link
                    key={venue}
                    href={activeSubmenuItem.href}
                    onClick={onClose}
                    className="border border-neutral-300 px-6 py-4 text-center text-sm text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  >
                    {venue}
                  </Link>
                ))}
              </div>
            </motion.div>
          ) : activeSubmenuItem?.promo ? (
            <motion.div
              key={activeSubmenuItem.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-md"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  className="object-cover"
                  src={activeSubmenuItem.promo.image}
                  alt=""
                  fill
                  sizes="28rem"
                />
              </div>
              <p className="mt-8 text-xs uppercase tracking-widest text-neutral-500">
                {activeSubmenuItem.promo.highlight}
              </p>
              <h3 className="mt-3 text-3xl font-light text-black">
                {activeSubmenuItem.promo.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {activeSubmenuItem.promo.description}
              </p>
              <Link
                href={activeSubmenuItem.href}
                onClick={onClose}
                className="mt-4 inline-block text-sm text-neutral-800 underline underline-offset-4 hover:text-neutral-600"
              >
                Discover more
              </Link>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <p className="text-sm uppercase tracking-widest text-neutral-500">
                Plan your visit
              </p>
              <div className="mt-6 flex max-w-md flex-col gap-3">
                {planLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="border border-neutral-300 px-6 py-4 text-center text-sm text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MenuOverlay;
