// components/about/FAQ.tsx
"use client";

import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/24/solid";

const faqs = [
  {
    q: "How can I collaborate with PD?",
    a: "Reach out via our contact form or email us at info@peacefordevelopment.org to discuss partnership opportunities.",
  },
  {
    q: "Are your reports publicly available?",
    a: "Yes—all our research outputs are free to download under Creative Commons on our Publications page.",
  },
  {
    q: "Can I volunteer as a community researcher?",
    a: "Absolutely! Check our Opportunities page for upcoming training cohorts and application details.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-white py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-4xl font-extrabold text-indigo-900 mb-12 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <Disclosure key={i}>
              {({ open }) => (
                <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <Disclosure.Button className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-t-xl">
                    <span className="text-lg font-medium text-indigo-700">
                      {f.q}
                    </span>
                    <ChevronUpIcon
                      className={`h-6 w-6 text-indigo-500 transform transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </Disclosure.Button>
                  <Disclosure.Panel className="px-6 pb-4 text-gray-600">
                    <div className="border-t pt-4 border-gray-200">{f.a}</div>
                  </Disclosure.Panel>
                </div>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
