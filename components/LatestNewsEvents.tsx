"use client";
import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

interface Post {
  _id: string;
  slug: { current: string };
  mainImage?: any;
  title: string;
  publishedAt: string;
  excerpt?: string;
  author?: { name: string };
  categories?: { title: string }[];
}

async function getPosts(): Promise<Post[]> {
  const query = `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    mainImage,
    excerpt,
    author->{name},
    categories[]->{title}
  }`;

  return client.fetch(query);
}

export default function LatestNewsEvents() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const fetchedPosts = await getPosts();
        setPosts(fetchedPosts || []);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // If loading or no posts, still render the sections with graceful fallbacks
  const featured = posts.slice(0, 3);
  // Show the next set of posts for Latest so we don't repeat the highlights
  const latest = posts.slice(3, 6);

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Highlights */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-8">
          Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {(featured.length > 0 ? featured : [null, null, null]).map(
            (post, i) => (
              <div key={i} className="overflow-hidden">
                <Link
                  href={post ? `/news/${post.slug.current}` : "/news"}
                  className="block group"
                >
                  <div className="rounded overflow-hidden shadow-sm bg-white">
                    {post?.mainImage ? (
                      <div className="w-full h-40 bg-gray-50 flex items-center justify-center overflow-hidden">
                        <Image
                          src={
                            post.mainImage
                              ? urlFor(post.mainImage)
                                  .width(1200)
                                  .height(680)
                                  .url()
                              : "/img1.jpg"
                          }
                          alt={post?.title ?? "Highlight image"}
                          width={600}
                          height={340}
                          className="object-contain w-full h-full"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-40 bg-gray-100 flex items-center justify-center">
                        <svg
                          className="w-16 h-16 text-gray-300"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7l9 6 9-6"
                          />
                        </svg>
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-blue-700 mb-2">
                        {post ? post.title : "No highlight available"}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {post?.excerpt ? post.excerpt : ""}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            )
          )}
        </div>

        {/* Latest News Row */}
        <h3 className="text-xl font-medium text-gray-700 mb-6">Latest News</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {(latest.length > 0 ? latest : [null, null, null]).map((post, i) => (
            <div key={i} className="flex gap-4 items-start border-b pb-6">
              <div className="w-32 flex-shrink-0">
                {post?.mainImage ? (
                  <div className="w-32 h-20 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <Image
                      src={urlFor(post.mainImage).width(400).height(240).url()}
                      alt={post.title}
                      width={200}
                      height={120}
                      className="object-contain w-full h-full"
                    />
                  </div>
                ) : (
                  <div className="w-32 h-20 bg-gray-100 rounded" />
                )}
              </div>
              <div>
                <Link
                  href={post ? `/news/${post.slug.current}` : "/news"}
                  className="text-md font-semibold text-blue-700 block mb-1"
                >
                  {post ? post.title : "No news available"}
                </Link>
                <p className="text-sm text-gray-500 mb-2">
                  {post?.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : ""}
                </p>
                <p className="text-sm text-gray-700 line-clamp-2">
                  {post?.excerpt ?? ""}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-left">
          <Link
            href="/news"
            className="inline-flex items-center px-4 py-2 bg-blue-700 text-white rounded shadow hover:bg-blue-800"
          >
            All news
          </Link>
        </div>
      </div>
    </section>
  );
}
