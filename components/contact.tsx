"use client";

import { useState } from "react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGlobe,
} from "react-icons/fa";
import { SiThreads } from "react-icons/si";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("❌ Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("⚠️ Server error. Please try again later.");
    }
  };

  return (
    <main className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[550px] flex items-center justify-center text-center text-white mb-16">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/img3.jpg" // <-- replace with your actual image
            alt="Contact background"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Text */}
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Whether you want to collaborate, support our programs, or just ask a
            question, we’d love to hear from you.
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto pb-20 px-6">
        {/* Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl shadow-md p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold text-blue-600 mb-6">
              Send us a message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-700 mb-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-300 text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-300 text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-white border border-gray-300 text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Send Message
              </button>
              {status && <p className="mt-2 text-sm text-blue-600">{status}</p>}
            </form>
          </div>

          {/* Contact Info & Socials */}
          <div className="flex flex-col justify-between space-y-8">
            {/* Info */}
            <div className="bg-gray-50 rounded-2xl shadow-md p-8 border border-gray-100">
              <h2 className="text-2xl font-semibold text-blue-600 mb-6">
                Contact Information
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-center gap-3">
                  <EnvelopeIcon className="h-6 w-6 text-blue-600" />
                  <a
                    href="mailto:info@peacefordevelopment.org"
                    className="hover:underline"
                  >
                    info@peacefordevelopment.org
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneIcon className="h-6 w-6 text-blue-600" />
                  <a href="tel:+254723139341" className="hover:underline">
                    +254 723 139341
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPinIcon className="h-6 w-6 text-blue-600" />
                  <span>Dadaab, Garissa County, Kenya</span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="bg-gray-50 rounded-2xl shadow-md p-8 border border-gray-100">
              <h2 className="text-2xl font-semibold text-blue-600 mb-6 text-center">
                Connect with Us
              </h2>
              <div className="flex flex-wrap justify-center gap-6 text-gray-600">
                <a
                  href="https://peacefordevelopment.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600"
                >
                  <FaGlobe size={26} />
                </a>
                <a
                  href="https://www.linkedin.com/company/dadaab-response-association"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600"
                >
                  <FaLinkedinIn size={26} />
                </a>
                <a
                  href="https://www.facebook.com/dadaabresponse"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600"
                >
                  <FaFacebookF size={26} />
                </a>
                <a
                  href="https://www.instagram.com/dadaab_response"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600"
                >
                  <FaInstagram size={26} />
                </a>
                <a
                  href="https://www.threads.net/@dadaab_response"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600"
                >
                  <SiThreads size={26} />
                </a>
                <a
                  href="https://x.com/dadaab_response"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600"
                >
                  <FaTwitter size={26} />
                </a>
              </div>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127673.99876802327!2d40.25064017477128!3d0.0981899484531339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17f560af3337327b%3A0x2e8e491a3f22aa39!2sDadaab!5e0!3m2!1sen!2ske!4v1759048504692!5m2!1sen!2ske"
              width="600"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </main>
  );
}
