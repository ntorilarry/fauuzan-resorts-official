"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import MenuOverlay from "./menu-overlay";
import { CiMenuBurger, CiSearch } from "react-icons/ci";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Mobile browsers can pop a `sticky` header out of view while their
  // address bar collapses/expands on scroll. Pinning it with `fixed` on
  // mobile avoids that, so we measure its height to reserve the space
  // it would otherwise occupy in the document flow.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateHeight = () => setHeaderHeight(header.offsetHeight);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-50 w-full bg-[#F3EEE7] will-change-transform sm:sticky sm:will-change-auto"
      >
        <div className="relative mx-auto flex max-w-8xl items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-6 cursor-pointer text-neutral-800 hover:text-neutral-600"
            >
              <CiMenuBurger className="h-5 w-5" />
              <span className="hidden text-sm tracking-wider font-medium sm:inline">
                Menu
              </span>
            </button>
            <button
              type="button"
              aria-label="Search"
              className="hidden text-neutral-800 hover:text-neutral-600 sm:inline-flex"
            >
              <CiSearch className="h-5 w-5" />
            </button>
          </div>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <Image
              src="/logo/logo_main_dark.png"
              alt="Fauzan Shore Club Logo"
              width={100}
              height={100}
              loading="eager"
              className=" h-12 lg:h-16 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-6">
            <button
              type="button"
              aria-label="Search"
              className="inline-flex text-neutral-800 hover:text-neutral-600 sm:hidden"
            >
              <CiSearch className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="hidden text-sm text-neutral-800 underline tracking-wider underline-offset-10 hover:text-neutral-600 sm:inline-block"
            >
              English
            </button>
            <Link href="/contact-us" className="hidden sm:inline-flex">
              <button className="inline-flex items-center tracking-wider cursor-pointer bg-[#313131] px-8 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800">
                Reserve
              </button>
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && <MenuOverlay onClose={() => setIsMenuOpen(false)} />}
        </AnimatePresence>
      </header>
      <div aria-hidden style={{ height: headerHeight }} className="sm:hidden" />
    </>
  );
};

export default Navbar;
