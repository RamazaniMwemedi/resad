"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  AcademicCapIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import { GlobeAltIcon, DocumentTextIcon } from "@heroicons/react/24/solid";
import { client } from "@/sanity/lib/client";
import { useState, useEffect } from "react";

export default function FeaturedResearch() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const query = `*[_type == "publication" && status == "Published"] | order(publishedAt desc)[0..7]{
      _id,
      title,
      "slug": slug.current,
      authors[],
      year,
      publishedAt,
      excerpt,
      mainImage,
      "imageUrl": mainImage.asset->url,
      "imageAlt": mainImage.alt,
      "pdfUrl": pdf.asset->url,
      "categories": categories[]-> { title }
    }`;

    async function fetchPublications() {
      try {
        const res = await client.fetch(query);
        if (!mounted) return;

        const mapped = (res || []).map((pub: any) => {
          const category = pub.categories?.[0]?.title ?? "Research";
          const year =
            pub.year ??
            (pub.publishedAt
              ? new Date(pub.publishedAt).getFullYear().toString()
              : "");
          const image = pub.imageUrl ?? "/images/report-1.png";
          const authors =
            (pub.authors || [])
              .map((a: any) => (typeof a === "string" ? a : a?.name))
              .filter(Boolean)
              .join(", ") || "PD Research Team";
          const downloadUrl = pub.pdfUrl ?? `/reports/${pub.slug}.pdf`;

          // choose icon based on category
          let icon = DocumentTextIcon;
          if (category && /education/i.test(category)) icon = AcademicCapIcon;
          else if (
            category &&
            /social|policy|governance|research/i.test(category)
          )
            icon = GlobeAltIcon;
          else if (category && /data|analysis|stats/i.test(category))
            icon = ChartBarIcon;

          return {
            title: pub.title,
            category,
            year,
            description: pub.excerpt ?? "",
            image,
            imageAlt: pub.imageAlt ?? pub.title,
            authors,
            downloadUrl,
            status: pub.status ?? "Published",
            icon,
            id: pub._id,
            slug: pub.slug,
          };
        });

        setItems(mapped);
      } catch (err) {
        console.error("Error fetching publications:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchPublications();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Featured Research & Insights
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our latest community-led research driving policy change and
            empowering communities.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="h-48 bg-gray-100" />
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-3" />
                  <div className="h-3 bg-gray-200 rounded w-5/6 mb-6" />
                  <div className="flex items-center justify-between">
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                    <div className="h-6 w-20 bg-gray-200 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="py-12">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mx-auto w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-4">
                <DocumentTextIcon className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No publications yet
              </h3>
              <p className="text-gray-600 mb-6">
                We don't have any published research available right now. You
                can add publications in the Studio or browse the publications
                page later.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/publications"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  View Publications
                </Link>

                <Link
                  href="/contacts"
                  className="inline-flex items-center px-6 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id || index}
                  href={`/publications/${
                    typeof item.slug === "string"
                      ? item.slug
                      : item.slug?.current || item.id
                  }`}
                  className="group flex flex-col bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  {/* Thumbnail */}
                  <div className="relative h-48 w-full">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-grow p-6">
                    {/* Metadata */}
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <Icon className="h-5 w-5 text-blue-600" />
                      <span>{item.category}</span>
                      <span>•</span>
                      <span>{item.year}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm flex-grow mb-4 line-clamp-3">
                      {item.description}
                    </p>

                    {/* Authors + Status */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>{item.authors}</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                        {item.status}
                      </span>
                    </div>

                    {/* Action */}
                    <div className="flex items-center text-blue-600 font-semibold mt-auto">
                      <span>Download PDF</span>
                      <ArrowRightIcon className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            href="/publications"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
          >
            View All Research
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
