import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12 md:py-36 min-h-screen/50">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand / Logo */}
        <div>
          <Link href="/">
            <Image
              src="/logo.png"
              alt="PD Logo"
              width={64}
              height={64}
              className="mb-4"
            />
          </Link>
          <p className="text-gray-400">
            Empowering refugees and host communities through data-driven
            research.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/programs" className="hover:text-white">
                Programs
              </Link>
            </li>
            <li>
              <Link href="/publications" className="hover:text-white">
                Research
              </Link>
            </li>
            <li>
              <Link href="/news" className="hover:text-white">
                News &amp; Events
              </Link>
            </li>
            <li>
              <Link href="/contacts" className="hover:text-white">
                Contacts
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-center">
              <MapPinIcon className="h-5 w-5 mr-2 text-blue-500" />
              Ifo Library Room 3, Dadaab (Kenya)
            </li>
            <li className="flex items-center">
              <EnvelopeIcon className="h-5 w-5 mr-2 text-blue-500" />
              <a
                href="mailto:info@peacefordevelopment.org"
                className="hover:text-white"
              >
                info@peacefordevelopment.org
              </a>
            </li>
            <li className="flex items-center">
              <PhoneIcon className="h-5 w-5 mr-2 text-blue-500" />
              <a href="tel:+254723139341" className="hover:text-white">
                +254 723 139341
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="hover:text-white">
              <FaFacebookF className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white">
              <FaTwitter className="h-6 w-6" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">
              <FaLinkedinIn className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Peace for Development. All rights
        reserved.
      </div>
      <br />
      <div className="container mx-auto text-center text-gray-500 text-sm">
        <hr className="border-gray-700 mb-4" />
        <br />
        <Link
          target="_blank"
          href="https://pixartlive.me"
          className="hover:text-white"
        >
          Developed by Pixart.
        </Link>
      </div>
    </footer>
  );
}
