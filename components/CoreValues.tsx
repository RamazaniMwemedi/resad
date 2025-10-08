"use client";
import { useState } from "react";
import Image from "next/image";

const values = [
  {
    title: "Local Ownership",
    desc: "Communities lead research design and implementation.",
  },
  {
    title: "Gender Equity",
    desc: "Females represent 40% of our core board members, ensuring inclusive leadership.",
  },
  {
    title: "Data Integrity",
    desc: "Rigorous methods ensure actionable, trustworthy insights.",
  },
];

export default function CoreValues() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleValue = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Core Values Accordion */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-10">
            Our Core Values
          </h2>
          <div className="space-y-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className={`border-b transition-all ${
                  openIndex === idx ? "border-blue-500" : "border-gray-200"
                }`}
              >
                <button
                  onClick={() => toggleValue(idx)}
                  className="flex justify-between items-center w-full py-4 text-left group"
                >
                  <span
                    className={`text-lg font-medium transition-colors ${
                      openIndex === idx
                        ? "text-blue-600"
                        : "text-gray-800 group-hover:text-blue-500"
                    }`}
                  >
                    {value.title}
                  </span>
                  <span
                    className={`text-2xl font-light transition-transform ${
                      openIndex === idx
                        ? "text-blue-600 rotate-45"
                        : "text-gray-400"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Animated expand */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === idx
                      ? "max-h-40 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 pb-4 pl-1">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image */}
        <div className="flex justify-center">
          <div className="rounded-2xl shadow-xl overflow-hidden w-full max-w-md max-h-[420px]">
            <Image
              src="/img4.jpg" // replace with your actual image
              alt="Core Values Illustration"
              width={540}
              height={840}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
