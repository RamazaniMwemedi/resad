import { AdjustmentsVerticalIcon, EyeIcon } from "@heroicons/react/24/solid";
import {
  HandRaisedIcon,
  UsersIcon,
  ShieldCheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import ImpactByNumbers from "@/components/ImpactByNumbers";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import GetInvolvedCTA from "@/components/getInvolved";
import ContactLocation from "@/components/ContactLocation";
import Link from "next/link";
import * as React from "react";
import { client } from "@/sanity/lib/client";
import TimelineClient from "../../components/TimelineClient";
import MotionDiv from "@/components/MotionDiv";
import CoreValues from "@/components/CoreValues";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <TimelineClient />
      <CoreValues />
      <MeetTheTeam />
      <PartnersNetworks />
      <GetInvolvedCTA />
    </>
  );
}
function AboutHero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 md:py-28">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Image */}
        <div className="relative w-full h-72 md:h-[28rem] rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/img1.jpg"
            alt="Researchers in the field"
            fill
            className="object-cover"
          />
        </div>

        {/* Right: Content */}
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            About Peace for Development
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl">
            Founded by refugees and host community graduates, we are a
            collective of local and refugee communities working together for
            lasting impact through participatory research and innovation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href="/contacts">
              <span className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
                Volunteer with Us
              </span>
            </Link>
            <Link href="/contacts">
              <span className="px-6 py-3 border border-blue-600 text-blue-700 rounded-xl font-medium hover:bg-blue-50 transition">
                Partner with Us
              </span>
            </Link>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
function MissionVision() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
          About Peace for Development
        </h2>

        {/* Overview */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-gray-700 leading-relaxed">
            Peace for Development (PD) is a grassroots initiative based in
            Kakuma Refugee Camp and surrounding host communities. Our mission is
            to empower youth and children, prevent violence and drug abuse,
            promote democratic values, and strengthen community reconciliation
            through inclusive, community-driven approaches.
          </p>
        </div>

        {/* Focus Areas */}
        <div className="mb-14">
          <h3 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
            Our Focus Areas
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">
                1. Youth Empowerment & Child Development
              </h4>
              <p className="text-gray-700">
                We support vulnerable children through education programs,
                after-school tutoring, and recreational sports events, reaching
                over 300 children and 500 youth annually with life skills and
                psychosocial support.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">
                2. Violence, Crime & Drug Prevention
              </h4>
              <p className="text-gray-700">
                Through quarterly awareness campaigns and peer mentorship, we
                educate over 1,000 youth and parents on drug abuse and crime
                prevention, building resilience and leadership in at-risk youth.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">
                3. Democracy, Tolerance & Dialogue Promotion
              </h4>
              <p className="text-gray-700">
                Our bi-weekly radio peace talks and inter-community dialogue
                forums promote civic education and peaceful coexistence, with
                over 24 broadcasts reaching 10,000+ listeners annually.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">
                4. Community Reconciliation & Mediation
              </h4>
              <p className="text-gray-700">
                PD trains 60+ local peacebuilders annually and establishes
                community mediation teams to resolve disputes and promote
                long-term reconciliation.
              </p>
            </div>

            <div className="md:col-span-2 bg-white border border-gray-100 rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">
                5. Advocacy & Better Living Conditions
              </h4>
              <p className="text-gray-700">
                We organize quarterly advocacy campaigns and community clean-up
                events, mobilizing over 1,000 residents to demand better
                services and contribute to safer, cleaner environments.
              </p>
            </div>
          </div>
        </div>

        {/* Monitoring & Impact */}
        <div className="mb-12 bg-white border border-gray-100 rounded-xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Monitoring, Budget & Impact
          </h3>
          <p className="text-gray-700 leading-relaxed">
            PD operates with a transparent M&E framework that includes baseline
            surveys, quarterly reviews, and community feedback forums. With an
            annual budget of KES 2.15 million, PD delivers measurable impact:
            improved education access, reduced youth crime, enhanced community
            dialogue, and empowered local mediators.
          </p>
        </div>

        {/* Commitment */}
        <div className="bg-white border border-gray-100 rounded-xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Our Commitment
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Peace for Development is driven by community participation and
            sustainability. We engage youth leaders, elders, and local
            stakeholders to ensure lasting peace and improved living standards.
            Despite challenges, our team remains dedicated to a peaceful,
            empowered future for Kakuma and beyond.
          </p>
        </div>
      </div>
    </section>
  );
}

// Team members are managed in Sanity. Rendered from server-fetched data.
// Convert MeetTheTeam into a server-style async component that fetches
// from the Sanity client directly using the pattern you requested.
async function MeetTheTeam() {
  const query = `*[_type == "teamMember"] | order(order asc){ name, role, "photoUrl": photo.asset->url, bio, email, phone, social[] {platform, url}, "slug": slug.current }`;

  let members: Array<any> = [];
  try {
    // client is a server-capable Sanity client imported at top of the file
    // import the client module dynamically to avoid bundling it to the client
    // in case this file is considered for client use elsewhere.
    // We expect there to be a `sanity/lib/client.ts` export named `client`.
    const clientModule = await import("@/sanity/lib/client");
    const client = clientModule.client;
    members = await client.fetch(query);
  } catch (err) {
    console.error("Failed to fetch team members from Sanity:", err);
    members = [];
  }

  if (!members || members.length === 0) {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
            Meet the Team
          </h2>
          <p className="text-gray-600">No team members have been added yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
          Meet the Team
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {members.map((member: any) => (
            <div
              key={member.slug || member.name}
              className="group relative bg-gradient-to-br from-blue-100 to-blue-100 rounded-2xl p-1 hover:from-blue-200 hover:to-blue-200 transition"
            >
              <div className="bg-white rounded-2xl p-6 flex flex-col items-center transform transition-transform group-hover:-translate-y-2">
                <div className="w-32 h-32 mb-4 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
                  {member.photoUrl ? (
                    <Image
                      src={member.photoUrl}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Image
                      src={"/team/placeholder.png"}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full"
                    />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {member.name}
                </h3>
                <p className="mt-1 text-gray-500">{member.role}</p>
                <div className="mt-4 flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  {(member.social || []).map((s: any, idx: number) => (
                    <a
                      key={idx}
                      href={s.url}
                      className="text-gray-400 hover:text-gray-600"
                      aria-label={s.platform}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12C24 5.373 18.627 0 12 0zM9.5 17.5c0 .828-.672 1.5-1.5 1.5S6.5 18.328 6.5 17.5 7.172 16 8 16s1.5.672 1.5 1.5zM11 11h-5v-1h5V7H8V6h3V5h1v6zM18.5 17.5c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5 1.5.672 1.5 1.5z" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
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
