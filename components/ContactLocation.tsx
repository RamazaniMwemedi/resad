// components/about/ContactLocation.tsx
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

export default function ContactLocation() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Contact Us
          </h2>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <MapPinIcon className="h-6 w-6 text-red-600" />
              <span>Dadaab Camp, Ifo Library Room 3, Off Kismayo Road</span>
            </li>
            <li className="flex items-center space-x-3">
              <EnvelopeIcon className="h-6 w-6 text-blue-600" />
              <Link
                href="mailto:ddbresponse@gmail.com"
                className="hover:underline"
              >
                ddbresponse@gmail.com
              </Link>
            </li>
            <li className="flex items-center space-x-3">
              <PhoneIcon className="h-6 w-6 text-blue-600" />
              <a href="tel:+254700000000" className="hover:underline">
                +254 700 000 000
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Our Location
          </h2>
          <div className="w-full aspect-video rounded-lg overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!…"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              className="border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
