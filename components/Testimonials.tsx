"use client";
// components/about/Testimonials.tsx
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

const quotes = [
  {
    text: "PD’s participatory surveys gave our community a real voice in policy discussions.",
    name: "Amina Hussein, Kakuma Camp Leader",
    role: "Community Representative",
    avatar: "/testimonials/amina.jpg",
  },
  {
    text: "Working with PD’s team taught me research skills I still use today.",
    name: "James Otieno, Refugee Researcher",
    role: "Research Assistant",
    avatar: "/testimonials/james.jpg",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + quotes.length) % quotes.length);
  const next = () => setIdx((i) => (i + 1) % quotes.length);

  const q = quotes[idx];
  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-blue-500 mb-12">
          What People Are Saying
        </h2>
        <div className="relative overflow-hidden bg-white shadow-xl rounded-3xl p-10">
          {/* Slide */}
          <div
            key={idx}
            className="transition-opacity duration-500 ease-in-out"
          >
            <p className="text-lg md:text-xl text-gray-700 italic mb-8">
              “{q.text}”
            </p>
            <div className="flex items-center justify-center space-x-4">
              <img
                src={q.avatar}
                alt={q.name}
                className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100"
              />
              <div className="text-left">
                <p className="font-semibold text-gray-900">{q.name}</p>
                <p className="text-sm text-gray-600">{q.role}</p>
              </div>
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white shadow-md text-blue-600 hover:bg-blue-50 transition"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white shadow-md text-blue-600 hover:bg-blue-50 transition"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  i === idx ? "bg-blue-600" : "bg-gray-300 hover:bg-blue-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
