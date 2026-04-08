"use client";

import Image from "next/image";
import Link from "next/link";
import { Logo } from "../../public";

const Footer = () => {
  return (
    <footer className=" bg-black mx-3 mb-3">
      <div className="p-4 mx-auto max-w-8xl sm:px-6 lg:px-14">
        <div className="flex items-center justify-between py-2 gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={Logo}
              alt="FauzanResort Logo"
              width={100}
              height={100}
              loading="eager"
              className="h-auto w-20 object-contain"
            />
          </Link>
          <p className="text-sm  text-gray-50">
            Fauzan Shore Club &middot; Wall Township, New Jersey
          </p>
        </div>
        <div className="mx-auto my-2 h-px w-full bg-[#d6ac63]" />
        <div className="pb-8 pt-4 ">
          <p className="text-sm mb-4 text-gray-50">
            &copy; 2025 Fauzan Shore Club. All rights reserved.
          </p>
          <p className="text-[9px] leading-4 text-gray-100">
            Fauzan Shore Club is a private estate venue located in Wall Township,
            New Jersey. All event spaces, capacities, and amenities described are
            subject to availability and may vary. Information shared on this
            website is subject to change at any time. Images shown may represent
            artistic renderings and may not reflect the exact current state of the
            property.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
