"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  AcademicCapIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { client } from "@/sanity/lib/client";
import { useState, useEffect } from "react";

export default function CorePrograms() {
  const [programsList, setProgramsList] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const query = `*[_type == "program" && status == "active"] | order(order asc, startDate desc)[0..2]{
      title,
      "slug": slug.current,
      shortDescription,
      "imageUrl": heroImage.asset->url
    }`;

    async function fetchPrograms() {
      try {
        const res = await client.fetch(query);
        if (!mounted) return;
        setProgramsList(res || []);
      } catch (err) {
        console.error("Error fetching programs:", err);
        if (mounted) setProgramsList([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchPrograms();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="relative py-20 bg-gray-50">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Core Programs
            </h2>
            <p className="text-sm text-gray-600 mt-2 max-w-xl">
              Short, high-impact programs led by our team — explore current
              initiatives and learn how to get involved.
            </p>
          </div>

          <div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium shadow-sm hover:shadow-md"
            >
              View all programs
              <ArrowRightIcon className="h-4 w-4 text-blue-600" />
            </Link>
          </div>
        </div>

        {/* Loading skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="h-40 bg-gray-100" />
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-3" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : !programsList || programsList.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-4">
              <DocumentTextIcon className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No active programs right now
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We’re not running any core programs at the moment. Check back
              later or visit the programs page to learn more about our upcoming
              work.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programsList.map((p: any, idx: number) => (
              <Link
                key={p._id || p.slug || idx}
                href={`/programs/${p.slug || ""}`}
                className="group block bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition-transform transform hover:-translate-y-1"
              >
                <div className="relative h-48 w-full">
                  {p.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-blue-200 to-blue-100 flex items-center justify-center">
                      <AcademicCapIcon className="h-12 w-12 text-blue-700" />
                    </div>
                  )}

                  <div className="absolute left-4 top-4 bg-white/80 rounded-full p-2 shadow backdrop-blur">
                    <DocumentTextIcon className="h-5 w-5 text-blue-700" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {p.title}
                  </h3>
                  {p.shortDescription && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {p.shortDescription}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-600">
                      Learn more
                    </span>
                    <ArrowRightIcon className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
