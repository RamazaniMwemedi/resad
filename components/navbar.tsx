"use client";

import React, { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import clsx from "clsx";

const navItems = [
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "News & Events", href: "/news" },
  { label: "Contact", href: "/contacts" },
];

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isDropdownHovered, setIsDropdownHovered] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  // start transparent only on the home page
  const [isTransparent, setIsTransparent] = useState<boolean>(pathname === "/");

  const handleMouseEnter = (label: string) => {
    setIsDropdownHovered(true);
    setActiveDropdown(label);
  };
  const handleMouseLeave = () => {
    setIsDropdownHovered(false);
    setActiveDropdown(null);
  };

  useEffect(() => {
    // only apply hero visibility behavior on the home page
    if (pathname !== "/") {
      setIsTransparent(false);
      return;
    }
    // Prefer IntersectionObserver to detect whether the hero (first section) is visible.
    const hero = document.querySelector("section");
    if (!hero || typeof IntersectionObserver === "undefined") {
      // Fallback: simple scroll threshold
      const onScroll = () => setIsTransparent(window.scrollY < 300);
      onScroll();
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        // when hero is intersecting (visible), make navbar transparent
        setIsTransparent(Boolean(entry.isIntersecting));
      },
      { root: null, threshold: 0.05 }
    );

    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  return (
    <div>
      <div
        className={clsx(
          "fixed inset-0 z-10 transition-opacity duration-300",
          isDropdownHovered ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onMouseEnter={handleMouseLeave}
      />

      <nav
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          {
            "bg-transparent": isTransparent,
            "bg-white": !isTransparent,
          }
        )}
      >
        <div className="px-4 sm:px-6 lg:px-14">
          <div className="flex justify-between items-center h-16 lg:h-24">
            {/* Logo & Mobile Menu */}
            <div className="flex items-center space-x-4 w-full md:w-auto">
              <Link href="/">
                <div className="flex items-center space-x-2">
                  <Image
                    src="/logo.png"
                    alt="PD Logo"
                    width={480}
                    height={480}
                    className={clsx(
                      "h-14 w-auto transition-transform duration-300 rounded "
                    )}
                  />
                </div>
              </Link>
              <div className="lg:hidden ml-auto">
                <React.Suspense>
                  <MobileMenu />
                </React.Suspense>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <div
              className={clsx("hidden md:flex items-center space-x-6", {
                "text-white": isTransparent,
                "text-gray-800": !isTransparent,
              })}
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx("hover:text-blue-600 transition", {
                    "text-white/90": isTransparent,
                    "text-gray-800": !isTransparent,
                  })}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/donate"
                className={clsx("px-4 py-2 rounded-full transition", {
                  "bg-white text-blue-600": isTransparent,
                  "bg-blue-600 text-white": !isTransparent,
                })}
              >
                Donate
              </Link>
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer: when navbar is opaque (not transparent) we render a spacer so page content doesn't jump */}
      <div
        aria-hidden="true"
        className={isTransparent ? "h-0" : "h-16 lg:h-24"}
      />
    </div>
  );
};

function MobileMenu() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, searchParams]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-md text-gray-800"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>
      <Transition show={isOpen} as={Fragment}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="fixed right-0 top-0 bottom-0 w-2/3 bg-white shadow-lg p-6 space-y-4">
              <div className="flex justify-end">
                <button onClick={() => setIsOpen(false)}>
                  <XMarkIcon className="h-6 w-6 text-gray-800" />
                </button>
              </div>
              <nav className="flex flex-col space-y-4 text-gray-800">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-lg hover:text-blue-600 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

export default Navbar;
