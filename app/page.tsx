import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  AcademicCapIcon,
  ChartBarIcon,
  SpeakerWaveIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import {
  BookOpenIcon,
  GlobeAltIcon,
  HeartIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import { client } from "@/sanity/lib/client";

// Interactive parts moved to client components
import FeaturedResearch from "../components/FeaturedResearch";
import CorePrograms from "../components/CorePrograms";
import ImpactByNumbers from "../components/ImpactByNumbers";
import LatestNewsEvents from "../components/LatestNewsEvents";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutBlurb />
      <FeaturedResearch />
      <CorePrograms />
      <ImpactByNumbers />
      <PartnersNetworks />
      <LatestNewsEvents />
      <CallToAction />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br min-h-screen from-blue-950 via-blue-900 to-blue-800 align-middle flex items-center">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
        {/* Text Section */}
        <div>
          <span className="inline-block bg-blue-700/30 text-blue-200 text-sm font-medium px-4 py-1 rounded-full mb-6">
            Evidence for Change
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-snug mb-6">
            Peace for Development
            <span className="block text-blue-400">
              Grassroots peace & development
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl leading-relaxed">
            Peace for Development (PD) is a grassroots initiative based in
            Kakuma Refugee Camp and surrounding host communities, committed to
            fostering peace and sustainable development through community-driven
            approaches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* CTA Buttons */}
          </div>
        </div>

        {/* Image Section */}
        <div className="relative h-96 lg:h-[500px] w-full">
          <Image
            src="/img1.jpg"
            alt="Community in Dadaab"
            fill
            className="object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

function AboutBlurb() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Column */}
          <div className="lg:w-1/2">
            <div className="border-l-4 border-blue-600 pl-6 lg:pl-10">
              <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-3">
                Who We Are
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-snug mb-6">
                About Peace for Development{" "}
                <span className="block text-blue-600">(PD)</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-5">
                Peace for Development (PD) is a grassroots initiative based in
                Kakuma Refugee Camp and surrounding host communities. Our
                mission is to empower youth and children, prevent violence and
                drug abuse, promote democratic values, and strengthen community
                reconciliation through inclusive, community-driven approaches.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                PD organizes its work under five strategic pillars including
                youth empowerment, violence prevention, dialogue promotion,
                community mediation, and advocacy to improve living conditions.
                We prioritize locally-led, sustainable interventions that
                strengthen community resilience and social cohesion.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center px-7 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Learn More About Us
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:w-1/2">
            <div className="relative">
              <Image
                src="/img2.jpg"
                alt="PD researchers in action"
                width={600}
                height={450}
                className="w-full h-auto rounded-2xl shadow-xl object-cover"
              />
              {/* Geometric accents */}
              <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-blue-100 rounded-2xl -z-10" />
              <div className="absolute -top-8 -left-8 w-28 h-28 bg-blue-50 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

async function PartnersNetworks() {
  // Server-side fetch organizations from Sanity
  const query = `*[_type == "organization"] | order(name asc){ name, website, "logoUrl": logo.asset->url }`;
  let orgs: Array<{ name: string; website?: string; logoUrl?: string }> = [];

  try {
    // client is a server-capable Sanity client imported at top of the file
    orgs = await client.fetch(query);
  } catch (err) {
    // On failure, leave orgs empty so we fall back to the static list below
    console.error("Failed to fetch organizations from Sanity:", err);
    orgs = [];
  }

  const partners =
    orgs && orgs.length > 0
      ? orgs.map((o) => ({
          name: o.name,
          href: o.website || "",
          logo: o.logoUrl || "",
        }))
      : [];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Our Partners & Networks
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Collaborating with leading organizations to amplify our impact and
            drive meaningful change
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
            {partners.map((partner) => {
              const hasHref = partner.href && partner.href.length > 0;
              const isExternal = hasHref && partner.href.startsWith("http");

              const Logo = (
                // Use a plain <img> for remote URLs (Sanity CDN) and fall back to Next/Image-compatible markup for local assets
                <img
                  src={partner.logo || "/logo.png"}
                  alt={`${partner.name} Logo`}
                  className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300 max-w-[140px] max-h-[60px]"
                />
              );

              return (
                <div key={partner.name}>
                  {hasHref ? (
                    <Link
                      href={partner.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="block opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-110"
                    >
                      {Logo}
                    </Link>
                  ) : (
                    <div className="block opacity-70">{Logo}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// LatestNewsEvents moved to components/LatestNewsEvents.tsx

function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 py-20">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-white opacity-10 rounded-full filter blur-3xl animate-float" />
        <div className="absolute bottom-[-15%] right-[-15%] w-96 h-96 bg-white opacity-10 rounded-full filter blur-2xl animate-float-delay" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-300 opacity-5 rounded-full filter blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 text-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Partner With Us to Drive
            <span className="block text-blue-300">Local Impact</span>
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-blue-100 mb-10 leading-relaxed">
            Join our community-driven initiatives in Dadaab. Whether you donate
            or volunteer, your contribution fuels research, empowers refugees,
            and builds sustainable solutions from the ground up.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-700 font-bold rounded-full shadow-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 hover:shadow-xl"
            >
              <HeartIcon className="h-6 w-6 mr-3 text-red-500" />
              Donate Now
            </Link>

            <Link
              href="/contacts"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-full shadow-lg hover:bg-white hover:text-blue-700 transform hover:scale-105 transition-all duration-200"
            >
              <UsersIcon className="h-6 w-6 mr-3" />
              Volunteer With Us
            </Link>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-8 text-blue-100">
            <div className="flex items-center">
              <AcademicCapIcon className="h-8 w-8 mr-3" />
              <span className="text-lg font-medium">Research Excellence</span>
            </div>
            <div className="flex items-center">
              <UsersIcon className="h-8 w-8 mr-3" />
              <span className="text-lg font-medium">Community Impact</span>
            </div>
            <div className="flex items-center">
              <ChartBarIcon className="h-8 w-8 mr-3" />
              <span className="text-lg font-medium">Policy Change</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
