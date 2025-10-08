"use client";
import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BuildingOfficeIcon,
  BookOpenIcon,
  ChartBarIcon,
  GlobeAltIcon,
  UsersIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/solid";

const events = [
  {
    year: "2020",
    title: "Founded by BHER Graduates - Refugees and Host Community",
    icon: BuildingOfficeIcon,
    description: "Establishing community-led research foundation",
  },
  {
    year: "2021",
    title: "LERRN Published Major Research Papers #11–14",
    icon: BookOpenIcon,
    description: "Major research milestone with international recognition",
  },
  {
    year: "2022",
    title: "20+ Reports on Education & Livelihoods",
    icon: ChartBarIcon,
    description: "Expanding research impact across key sectors",
  },
  {
    year: "2023",
    title: "Partnered with UNHCR on Climate Study",
    icon: GlobeAltIcon,
    description: "Leading climate action and environmental research",
  },
  {
    year: "2024",
    title: "40% Female Research Leads on Core Board",
    icon: UsersIcon,
    description: "Achieving gender equity in leadership roles",
  },
  {
    year: "2025",
    title: "Annual Report Launch",
    icon: RocketLaunchIcon,
    description: "Showcasing comprehensive organizational impact",
  },
];

export default function TimelineClient() {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % events.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-gray-900">Our Story</h2>
          <p className="text-lg text-gray-600 mt-3">
            From humble beginnings to international recognition
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative">
          {/* Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-gray-200 hover:bg-gray-50 rounded-full p-3 shadow-sm transition-all duration-200"
          >
            ◀
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-gray-200 hover:bg-gray-50 rounded-full p-3 shadow-sm transition-all duration-200"
          >
            ▶
          </button>

          {/* Cards container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex space-x-6"
              animate={{ x: `-${currentSlide * 22}rem` }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              style={{ width: `${events.length * 22}rem` }}
            >
              {events.map((event, index) => {
                const Icon = event.icon;
                return (
                  <div
                    key={index}
                    className="w-88 min-w-[22rem] max-w-[22rem] bg-white rounded-2xl shadow-md border border-gray-200 p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                  >
                    {/* Year + Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-2xl font-bold text-blue-600`}>
                        {event.year}
                      </span>
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    {/* Title */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    {/* Description */}
                    <p className="text-sm text-gray-600 flex-grow">
                      {event.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-blue-600 scale-110"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-2xl p-10 shadow-sm border border-blue-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Join Our Journey
            </h3>
            <p className="text-gray-600 mb-6">
              Be part of our continuing story of community-led research and
              impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacts">
                <span className="inline-block px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors cursor-pointer">
                  Partner With Us
                </span>
              </Link>
              <Link href="/publications">
                <span className="inline-block px-6 py-3 border border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors cursor-pointer">
                  View Our Research
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
