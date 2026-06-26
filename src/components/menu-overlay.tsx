"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiX } from "react-icons/hi";

type MenuOverlayProps = {
  onClose: () => void;
};

const primaryLinks = [
  { name: "Home", href: "/" },
  { name: "Gallery", href: "/gallery" },
  { name: "Event Spaces", href: "/floor-plans" },
  { name: "Downloads", href: "/downloads" },
  { name: "Contact Us", href: "/contact-us" },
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
  return (
    <motion.div
      className="fixed inset-0 z-[60]"
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div
        className="relative flex h-full w-full flex-col lg:w-[90%] lg:flex-row"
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

        <div className="flex w-full flex-col bg-white px-8 pt-8 pb-12 sm:px-12 lg:w-[42%] lg:px-16 lg:py-16">
          <Link href="/" onClick={onClose} className="inline-block">
            <Image
              src="/logo/logo_main_dark.png"
              alt="Fauzan Shore Club Logo"
              width={100}
              height={100}
              className="h-14 w-auto object-contain"
            />
          </Link>

          <motion.nav
            className="mt-16 flex flex-col gap-2 lg:mt-24"
            variants={listVariants}
            initial="hidden"
            animate="visible"
          >
            {primaryLinks.map((item) => (
              <motion.div key={item.href} variants={itemVariants}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group inline-flex items-center text-3xl font-light text-neutral-900 transition-colors hover:text-[#d6ac63] sm:text-4xl"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        </div>

        <div className="flex w-full flex-1 flex-col justify-center bg-[#f3efe6] px-8 py-12 sm:px-12 lg:px-16">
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
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MenuOverlay;
