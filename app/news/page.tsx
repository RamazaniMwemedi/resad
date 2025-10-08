// app/news/page.tsx

import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/sanity/lib/client";

const builder = imageUrlBuilder(client);
const urlFor = (source: any) => builder.image(source);

interface Post {
  _id: string;
  slug: { current: string };
  title: string;
  excerpt?: string;
  mainImage?: any;
  publishedAt: string;
  author?: { name: string; image?: any };
  categories?: { title: string }[];
}

async function getPosts(): Promise<Post[]> {
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      author->{name, image},
      categories[]->{title}
    }`
  );
}
export default async function BlogIndexPage() {
  const posts = await getPosts();
  if (!posts.length) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white">
        <h2 className="text-2xl text-gray-600">No posts available</h2>
      </main>
    );
  }

  const featured = posts[0];
  const trending = posts.slice(1, 5);

  return (
    <main className="max-w-7xl mx-auto bg-white text-gray-800 space-y-20">
      {/* Hero with Featured */}
      <Link
        href={`/news/${featured.slug.current}`}
        className="relative rounded-2xl overflow-hidden shadow-lg"
      >
        {featured.mainImage && (
          <Image
            src={urlFor(featured.mainImage).width(1200).height(600).url()}
            alt={featured.title}
            width={1200}
            height={600}
            className="w-full h-[420px] md:h-[500px] object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 p-8 md:p-12 text-white max-w-2xl">
          <span className="bg-blue-600 px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-4">
            {featured.title}
          </h1>
          <p className="mt-3 text-gray-200 line-clamp-2">{featured.excerpt}</p>
          <p className="mt-4 text-sm">
            {formatDistanceToNow(new Date(featured.publishedAt), {
              addSuffix: true,
            })}{" "}
            — {featured.author?.name}
          </p>
        </div>
      </Link>

      {/* Trending Section */}
      <SectionGrid
        title="Trending"
        items={trending}
        seeAllHref="/news?filter=trending"
      />

      {/* Latest News */}
      <SectionGrid
        title="Latest News"
        items={posts.slice(5, 9)}
        seeAllHref="/news?filter=news"
      />

      {/* Must Read */}
      <SectionList
        title="Must Read"
        items={posts.slice(9, 13)}
        seeAllHref="/news?filter=blog"
      />

      {/* Newsletter */}
      <section className="bg-blue-50 py-16 rounded-2xl text-center">
        <h3 className="text-2xl font-bold mb-3">Stay Updated</h3>
        <p className="text-gray-600 mb-6">
          Subscribe to receive the latest stories, research, and community
          highlights.
        </p>
        <div className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-grow px-4 py-3 rounded-l-full border border-gray-300 focus:outline-none"
          />
          <button className="px-6 bg-blue-600 text-white font-semibold rounded-r-full hover:bg-blue-700 transition">
            Subscribe
          </button>
        </div>
      </section>
    </main>
  );
}

// Reusable grid section for cards
function SectionGrid({
  title,
  items,
  seeAllHref,
}: {
  title: string;
  items: Post[];
  seeAllHref: string;
}) {
  return (
    <section className=" px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <Link href={seeAllHref} className="text-blue-600 hover:underline">
          See all
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <Link
            key={p._id}
            href={`/news/${p.slug.current}`}
            className="group block overflow-hidden rounded-lg shadow hover:shadow-lg transition"
          >
            {p.mainImage && (
              <Image
                src={urlFor(p.mainImage).width(400).height(250).url()}
                alt={p.title}
                width={400}
                height={250}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
              />
            )}
            <div className="p-4 bg-white">
              <h3 className="font-medium text-lg mb-2">{p.title}</h3>
              {p.excerpt && (
                <p className="text-sm text-gray-500 line-clamp-2">
                  {p.excerpt}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Reusable list section for inline items
function SectionList({
  title,
  items,
  seeAllHref,
}: {
  title: string;
  items: Post[];
  seeAllHref: string;
}) {
  return (
    <section className=" px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <Link href={seeAllHref} className="text-blue-600 hover:underline">
          See all
        </Link>
      </div>
      <div className="space-y-6">
        {items.map((p) => (
          <Link
            key={p._id}
            href={`/news/${p.slug.current}`}
            className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 hover:bg-gray-50 p-4 rounded-lg transition"
          >
            {p.mainImage && (
              <Image
                src={urlFor(p.mainImage).width(200).height(120).url()}
                alt={p.title}
                width={200}
                height={120}
                className="rounded object-cover flex-shrink-0"
              />
            )}
            <div>
              <p className="font-medium">{p.title}</p>
              <p className="text-sm text-gray-500">
                {formatDistanceToNow(new Date(p.publishedAt), {
                  addSuffix: true,
                })}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
