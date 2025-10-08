"use client";
import { useEffect, useState } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

export default function Impact({ programs }: { programs?: any[] }) {
  const [start, setStart] = useState(false);

  useEffect(() => {
    setStart(true);
  }, []);

  // derive metrics from programs if provided
  const derivedMetrics = (() => {
    if (!programs || programs.length === 0) return [];
    const map: Record<string, { value: number; label?: string }> = {};
    for (const p of programs) {
      if (Array.isArray(p.impact)) {
        for (const it of p.impact) {
          const label = (it.label || "").trim();
          if (!label) continue;
          map[label] = map[label] || { value: 0, label };
          map[label].value += typeof it.value === "number" ? it.value : 0;
        }
      }
    }
    return Object.values(map);
  })();

  return (
    <section className="bg-blue-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-10">Our Impact</h2>
        <br />
        {derivedMetrics.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {derivedMetrics.map((m, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-xl p-4 transition"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <div className="text-3xl font-extrabold text-blue-700">
                  {start ? <CountUp end={m.value} duration={1.5} /> : 0}
                </div>
                <p className="mt-1 text-xs text-gray-600">{m.label}</p>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-lg">Impact data will appear here.</p>
        )}
      </div>
    </section>
  );
}
