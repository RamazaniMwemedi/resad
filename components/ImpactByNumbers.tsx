"use client";
import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client";

export default function ImpactByNumbers() {
  const [stats, setStats] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const query = `*[_type == "impact"] | order(order asc){ label, value, isPercent }`;

    async function fetchImpacts() {
      try {
        const res = await client.fetch(query);
        if (!mounted) return;
        setStats(res || []);
      } catch (err) {
        console.error("Error fetching impacts:", err);
        if (mounted) setStats([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchImpacts();
    return () => {
      mounted = false;
    };
  }, []);

  const itemsToRender = !loading && stats && stats.length > 0 ? stats : [];
  const showEmptyState = !loading && Array.isArray(stats) && stats.length === 0;

  return (
    <section className="relative py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Impact by Numbers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Evidence of the change we’re creating across communities.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 p-8 text-center animate-pulse"
              >
                <div className="h-10 bg-gray-200 rounded w-1/3 mx-auto mb-6" />
                <div className="h-6 bg-gray-200 rounded w-1/4 mx-auto" />
              </div>
            ))}
          </div>
        ) : showEmptyState ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-800 mb-2">
              No impact metrics available
            </h3>
            <p className="text-gray-500">
              Add metrics in Sanity Studio to display them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {itemsToRender.map(
              ({ label, value, isPercent }: any, idx: number) => (
                <div
                  key={idx}
                  className="rounded-xl border border-gray-200 p-8 text-center hover:shadow-md transition-shadow duration-200"
                >
                  <div className="text-5xl md:text-6xl font-extrabold text-blue-600 mb-3">
                    {value}
                    {isPercent ? "%" : "+"}
                  </div>
                  <div className="text-base font-medium text-gray-700">
                    {label}
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
