import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/sanity/lib/client";
import { PortableText } from "@portabletext/react";

const builder = imageUrlBuilder(client);
const urlFor = (source: any) => builder.image(source);

interface Program {
  title: string;
  slug: { current: string };
  shortDescription?: string;
  body?: any[];
  heroImage?: { asset?: { url?: string }; alt?: string };
  location?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  impact?: Array<{ label?: string; value?: number; isPercent?: boolean }>;
  gallery?: Array<any>;
  partners?: Array<any>;
  managers?: Array<any>;
  documents?: Array<any>;
  cta?: { label?: string; internal?: { current: string }; url?: string };
}

async function getProgram(slug: string): Promise<Program | null> {
  const query = `*[_type == "program" && slug.current == $slug][0] {
    title,
    slug,
    shortDescription,
    body,
    heroImage{
      asset-> { url },
      alt
    },
    location,
    status,
    startDate,
    endDate,
    impact,
    gallery[]{..., asset-> { url }},
    partners[]->{title, _id},
    managers[]->{name, _id, image},
    documents,
    cta
  }`;
  return client.fetch(query, { slug });
}

async function getMore(currentSlug: string): Promise<Program[]> {
  const query = `*[_type == "program" && slug.current != $slug] | order(order asc)[0...6] {
    title, slug
  }`;
  return client.fetch(query, { slug: currentSlug });
}

export default async function ProgramPage(props: any) {
  const { params } = props;
  const { slug } = params as { slug: string };
  const program = await getProgram(slug);
  if (!program) return notFound();

  const more = await getMore(slug);

  return (
    <main className="bg-white py-12">
      <div className="max-w-screen mx-auto mb-12 grid md:grid-cols-2 gap-8 items-center bg-blue-200 px-4 py-4 md:py-16 md:px-16">
        {/* Left - Title & Description */}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            {program.title}
          </h1>

          {program.shortDescription && (
            <p className="text-lg text-gray-700 mb-6">
              {program.shortDescription}
            </p>
          )}

          <div className="text-sm text-gray-500 space-x-2">
            {program.location && <span>{program.location}</span>}
            {program.status && (
              <span className="capitalize">• {program.status}</span>
            )}
            {(program.startDate || program.endDate) && (
              <span>
                •{" "}
                {program.startDate
                  ? format(new Date(program.startDate), "dd MMM yyyy")
                  : ""}
                {program.endDate
                  ? ` — ${format(new Date(program.endDate), "dd MMM yyyy")}`
                  : ""}
              </span>
            )}
          </div>
        </div>

        {/* Right - Hero Image */}
        {program.heroImage && (
          <div className="w-full rounded-lg overflow-hidden shadow-md border border-gray-200">
            <Image
              src={
                program.heroImage.asset?.url
                  ? program.heroImage.asset.url
                  : "/images/placeholder-image.png"
              }
              alt={program.heroImage?.alt || program.title}
              width={800}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </div>

      {/* Rest of content */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 px-6 py-12">
        {/* Main content */}
        <article className="md:col-span-2 space-y-12">
          {/* Body */}
          <div className="prose max-w-none text-gray-800">
            <PortableText value={program.body || []} />
          </div>

          {/* Impact Section */}
          {program.impact && program.impact.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Impact & Outcomes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {program.impact.map((it, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border p-6 text-center hover:shadow-md transition"
                  >
                    <div className="text-4xl font-extrabold text-blue-700 mb-2">
                      {it.isPercent ? `${it.value ?? 0}%` : (it.value ?? 0)}
                    </div>
                    <div className="text-sm text-gray-600">{it.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gallery */}
          {program.gallery && program.gallery.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {program.gallery.map((g: any, i: number) => (
                  <div key={i} className="rounded-lg overflow-hidden">
                    <Image
                      src={g.asset?.url || "/images/placeholder-image.png"}
                      alt={g.alt || `Gallery image ${i + 1}`}
                      width={800}
                      height={600}
                      className="w-full h-48 object-cover hover:scale-105 transition"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Documents */}
          {program.documents && program.documents.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Documents
              </h3>
              <ul className="space-y-3">
                {program.documents.map((d: any, i: number) => (
                  <li key={i}>
                    {d.file?.asset?.url ? (
                      <a
                        href={d.file.asset.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 hover:underline font-medium"
                      >
                        {d.title || "Document"}
                      </a>
                    ) : d.url ? (
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 hover:underline font-medium"
                      >
                        {d.title || "External link"}
                      </a>
                    ) : (
                      <span className="text-gray-600">
                        {d.title || "Document"}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* More Programs */}
          <div className="bg-gray-50 rounded-xl p-6 border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              More Programs
            </h3>
            {more.length > 0 ? (
              <ul className="space-y-3">
                {more.map((m) => (
                  <li
                    key={m.slug.current}
                    className="hover:bg-white hover:shadow-sm transition rounded-md"
                  >
                    <Link
                      href={`/programs/${m.slug.current}`}
                      className="block px-3 py-2 text-gray-800 hover:text-blue-700"
                    >
                      {m.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">No other programs.</p>
            )}
          </div>

          {/* Program Contacts */}
          {program.managers && program.managers.length > 0 && (
            <div className="bg-white border rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">
                Program Contacts
              </h4>
              <ul className="space-y-4">
                {program.managers.map((m: any) => (
                  <li key={m._id} className="flex items-center gap-3">
                    {m.image?.asset?.url && (
                      <Image
                        src={m.image.asset.url}
                        alt={m.name}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                    )}
                    <div>
                      <div className="font-medium text-gray-800">{m.name}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Call to Action */}
          {program.cta && (
            <div className="bg-blue-700 text-white rounded-xl p-6 text-center">
              {program.cta.label && (
                <div className="font-semibold mb-3">{program.cta.label}</div>
              )}
              {program.cta.internal?.current ? (
                <Link
                  href={`/${program.cta.internal.current}`}
                  className="inline-block px-5 py-2 bg-white text-blue-700 rounded font-medium hover:bg-gray-100"
                >
                  Go
                </Link>
              ) : program.cta.url ? (
                <a
                  href={program.cta.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block px-5 py-2 bg-white text-blue-700 rounded font-medium hover:bg-gray-100"
                >
                  Open
                </a>
              ) : null}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
