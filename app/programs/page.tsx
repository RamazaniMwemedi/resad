import {
  AcademicCapIcon,
  ChartBarSquareIcon,
  SpeakerWaveIcon,
  UsersIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import ImpactAndStories from "@/components/programs/ImpactAndStories";
import GetInvolvedAndFAQ from "@/components/programs/GetInvolvedAndFAQ";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { client } from "@/sanity/lib/client";
import imageUrlBuilder from "@sanity/image-url";
import { PortableText } from "@portabletext/react";

const builder = imageUrlBuilder(client);
const urlFor = (source: any) => builder.image(source);

interface Program {
  title: string;
  slug: { current: string };
  shortDescription?: string;
  body?: any;
  heroImage?: {
    _type?: string;
    asset?: { _ref?: string; url?: string } | { url?: string };
    alt?: string;
  };
  location?: string;
  status?: "active" | "paused" | "completed" | "archived";
  startDate?: string;
  endDate?: string;
  impact?: Array<{ label?: string; value?: number; isPercent?: boolean }>;
  gallery?: Array<any>;
  partners?: Array<any>;
  managers?: Array<any>;
  documents?: Array<any>;
  cta?: { label?: string; internal?: { current: string }; url?: string };
  featured?: boolean;
  order?: number;
  seo?: { metaTitle?: string; metaDescription?: string; metaImage?: any };
}

// Update getPrograms to return Program[]
async function getPrograms(): Promise<Program[]> {
  const query = `*[_type == "program"] {
    title,
    slug,
    shortDescription,
    impact,
    heroImage {
      asset-> {
        url
      },
      alt
    }
  }`;
  return client.fetch(query);
}

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <ProgramsHero />
      <ProgramsOverview programs={programs} />
      <ImpactAndStories programs={programs} />
      <GetInvolvedAndFAQ />
    </>
  );
}

function ProgramsHero() {
  const links = [
    { href: "#higher-ed", label: "Higher Education" },
    { href: "#research", label: "Research & R&D" },
    { href: "#advocacy", label: "Advocacy" },
    { href: "#capacity", label: "Community Capacity" },
    { href: "#mne", label: "Monitoring & Eval" },
  ];

  return (
    <section className="relative bg-blue-100 py-20 md:py-28">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Our Programs
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
            Building local capacity, driving policy change, and empowering
            communities in Dadaab.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-blue-600 hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-12 hidden md:block">
            <a href="#higher-ed" aria-label="Scroll to Higher Education">
              <ChevronDownIcon className="h-8 w-8 text-gray-400 hover:text-gray-600 transition" />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-80 md:h-[28rem]">
          <Image
            src="/img3.jpg" // replace with real image
            alt="Programs illustration"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function ProgramsOverview({ programs }: { programs: Program[] }) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Our Program Areas
        </h2>
        <div className="space-y-12">
          {programs.map((p) => (
            <div
              key={p.slug.current}
              className="flex flex-col lg:flex-row items-center"
            >
              <Image
                src={
                  p.heroImage && p.heroImage.asset?.url
                    ? p.heroImage.asset.url
                    : "/public/placeholder-image.png"
                }
                alt={p.heroImage?.alt || "Program Image"}
                width={600}
                height={400}
                className="w-full lg:w-1/2 h-96 object-cover"
              />
              <div className="p-6 lg:w-1/2">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  {p.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {p.shortDescription || "Description not available."}
                </p>

                <Link
                  href={`/programs/${p.slug.current}`}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Learn more about {p.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
