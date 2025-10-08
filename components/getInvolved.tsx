// components/about/GetInvolvedCTA.tsx
import Link from "next/link";

export default function GetInvolvedCTA() {
  return (
    <section className="relative bg-blue-600 py-20">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 opacity-95" />

      <div className="relative container mx-auto px-6 text-center text-white">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">
          Partner with Us to Localize Solutions
        </h2>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10">
          Together we can empower communities, drive innovation, and create
          lasting change. Your support makes all the difference.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-6">
          <Link
            href="/donate"
            className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Donate
          </Link>
          <Link
            href="/contacts"
            className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 shadow-md hover:-translate-y-0.5 transition-all"
          >
            Volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}
