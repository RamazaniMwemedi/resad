"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import VideoPlayer from "./VideoPlayer";

export default function VideoPublicationsClient() {
  const videoPublications = [
    {
      title: "PD Community Research Impact - Documentary",
      description:
        "An in-depth documentary showcasing how our community-led research drives real policy change and empowers refugee and host communities.",
      thumbnail: "/images/img-4.png",
      duration: "15:30",
      category: "Documentary",
      year: "2024",
      videoUrl: "/reports/video-1.mp4",
      views: "2.3K",
      type: "hosted",
    },
    {
      title: "LERRN Research Presentation - PD Working Papers",
      description:
        "Comprehensive presentation of our LERRN working papers and their impact on refugee research and policy development.",
      thumbnail: "/images/img-5.png",
      duration: "22:45",
      category: "Research Presentation",
      year: "2024",
      videoUrl: "/reports/video-2.mp4",
      views: "1.8K",
      type: "hosted",
    },
  ];

  const categories = [
    "All",
    "Documentary",
    "Panel Discussion",
    "Research Presentation",
    "Educational",
    "Conference",
    "Community Stories",
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<{
    url: string;
    title: string;
    description: string;
    isYouTube: boolean;
  } | null>(null);

  const filteredVideos =
    selectedCategory === "All"
      ? videoPublications
      : videoPublications.filter(
          (video) => video.category === selectedCategory
        );

  const handleVideoPlay = (video: (typeof videoPublications)[0]) => {
    setSelectedVideo({
      url: video.videoUrl,
      title: video.title,
      description: video.description,
      isYouTube: video.type === "youtube",
    });
  };

  const handleVideoClose = () => setSelectedVideo(null);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Video Publications
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Watch our research presentations, documentaries, and community
            stories that bring our work to life
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === category ? "bg-blue-600 text-white shadow-lg" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div
                className="relative cursor-pointer"
                onClick={() => handleVideoPlay(video)}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 rounded-full p-4 hover:bg-white transition-colors">
                      <svg
                        className="w-8 h-8 text-blue-600"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-black/75 text-white px-2 py-1 rounded text-xs font-medium">
                    {video.duration}
                  </div>

                  <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {video.category}
                  </div>

                  {video.type === "hosted" && (
                    <div className="absolute top-3 right-3 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      HD Quality
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500">{video.year}</span>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    <span>{video.views} views</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                  {video.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {video.description}
                </p>

                {video.type === "hosted" ? (
                  <button
                    onClick={() => handleVideoPlay(video)}
                    className="inline-flex items-center space-x-2 w-full justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium group shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Play HD Video</span>
                    <span className="bg-white/20 px-2 py-1 rounded text-xs">
                      Premium
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleVideoPlay(video)}
                    className="inline-flex items-center space-x-2 w-full justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium group shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Watch on YouTube</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <VideoPlayer
          isOpen={selectedVideo !== null}
          onClose={handleVideoClose}
          videoUrl={selectedVideo?.url || ""}
          title={selectedVideo?.title || ""}
          description={selectedVideo?.description}
          isYouTube={selectedVideo?.isYouTube || false}
        />
      </div>
    </section>
  );
}
