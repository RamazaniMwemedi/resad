import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDistanceToNow, format } from "date-fns";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/sanity/lib/client";
import { PortableText } from "@portabletext/react";

const builder = imageUrlBuilder(client);
const urlFor = (source: any) => builder.image(source);

interface Post {
  title: string;
  publishedAt: string;
  author?: { name: string; image?: any };
  mainImage?: any;
  excerpt?: string;
  body: any[];
  categories?: { title: string }[];
  slug: { current: string };
}

async function getPost(slug: string): Promise<Post | null> {
  const query = `*[_type == "post" && slug.current == $slug][0] {
    title,
    publishedAt,
    author->{name, image},
    mainImage,
    body,
    categories[]->{title},
    slug
  }`;
  return client.fetch(query, { slug });
}

async function getMore(slug: string): Promise<Post[]> {
  const query = `*[_type == "post" && slug.current != $slug] | order(publishedAt desc)[0...6] {
    title,
    slug,
    publishedAt
  }`;
  return client.fetch(query, { slug });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return notFound();

  const more = await getMore(slug);

  return (
    <main className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto mb-12">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
          {post.title}
        </h1>

        {/* Category Badge */}
        {post.categories?.[0]?.title && (
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded mb-4">
            {post.categories[0].title}
          </span>
        )}

        {/* Metadata */}
        <p className="text-sm text-gray-500">
          {format(new Date(post.publishedAt), "EEEE, dd MMMM yyyy, h:mm a")} —
          Hosted by {post.author?.name}
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        {/* Left: main article */}
        <article className="md:col-span-2 space-y-6">
          <div>
            {/* Main Image */}
            {post.mainImage && (
              <div className="w-full rounded-lg overflow-hidden shadow-md my-6 border border-gray-200">
                <Image
                  src={urlFor(post.mainImage)
                    .width(1600)
                    .height(900)
                    .auto("format")
                    .fit("max")
                    .url()}
                  alt={post.title}
                  width={1600}
                  height={900}
                  className="w-full h-auto object-contain"
                />
              </div>
            )}

            {/* Content Sections */}
            <div className="prose max-w-none text-gray-700">
              <PortableText value={post.body} />
            </div>
          </div>
        </article>

        {/* Right: sidebar */}
        <aside className="hidden md:block md:col-span-1 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">
              More News
            </h3>
            {more.length > 0 ? (
              <ul className="space-y-4">
                {more.map((m) => (
                  <li
                    key={m.slug.current}
                    className="border rounded-lg p-4 shadow-sm hover:bg-gray-100 transition"
                  >
                    <Link
                      href={`/news/${m.slug.current}`}
                      className="block text-gray-800 hover:text-blue-700 transition"
                    >
                      <div className="text-sm text-gray-500 mb-1">
                        {format(new Date(m.publishedAt), "dd MMM yyyy")}
                      </div>
                      <div className="font-medium text-lg">{m.title}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-gray-600 text-center">
                No other news right now.
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h4 className="font-semibold text-gray-800 mb-3">
              Connect with us
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              To keep up to date with our events and activities, sign up for our
              email list.
            </p>
            <Link
              href="/contacts"
              className="inline-block px-4 py-2 bg-blue-700 text-white rounded text-sm font-medium hover:bg-blue-800 transition"
            >
              Sign up
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
