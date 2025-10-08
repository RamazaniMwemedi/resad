"use client";

import React, { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
const PaystackWrapper = dynamic(() => import("./PaystackWrapper"), {
  ssr: false,
});

async function postDonationRecord(payload: any) {
  try {
    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json();
  } catch (err) {
    console.error("Failed to save donation", err);
    return { ok: false };
  }
}

export default function DonateContent() {
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [isMonthly, setIsMonthly] = useState(false);
  const [showDonorInfo, setShowDonorInfo] = useState(false);
  const [anonymous, setAnonymous] = useState(false);

  const [donorInfo, setDonorInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    phone: "",
  });

  const handleDonorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDonorInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      amount: selectedAmount,
      isMonthly,
      currency: "KES", // for now
      anonymous,
      donorInfo: showDonorInfo ? donorInfo : null,
    };
    console.log("Submitting donation:", payload);
    // TODO: send payload to backend / payment API
  };

  return (
    <main className="bg-white text-gray-800">
      {/* Two-column donation intro */}
      <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Left: Image + Text */}
        <div>
          <Image
            src="/img4.jpg"
            alt="Donate to support"
            width={600}
            height={600}
            className="rounded-lg object-cover w-full h-[550px] mb-6"
          />
          <div className="text-gray-700 space-y-4">
            <p>
              Every contribution helps empower local researchers, support
              education, and build sustainable solutions in refugee communities.
            </p>
            <p className="font-medium text-gray-900">
              Together, we can provide opportunities, dignity, and hope.
            </p>
          </div>
        </div>

        {/* Right: Donation Form */}
        <div className="bg-white border border-gray-200 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">
            How would you like to donate?
          </h2>

          {/* Toggle */}
          <div className="flex space-x-4 mb-6">
            <button
              type="button"
              className={`flex-1 py-2 rounded-xl font-medium border ${
                !isMonthly
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
              onClick={() => setIsMonthly(false)}
            >
              One-off
            </button>
            <button
              type="button"
              className={`flex-1 py-2 rounded-xl font-medium border ${
                isMonthly
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
              onClick={() => setIsMonthly(true)}
            >
              Monthly
            </button>
          </div>

          {/* Presets */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[7000, 5000, 2500].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setSelectedAmount(amt)}
                className={`py-3 rounded-xl font-semibold border ${
                  selectedAmount === amt
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-blue-600 border-blue-600 hover:bg-blue-50"
                }`}
              >
                Ksh {amt.toLocaleString()}
              </button>
            ))}
          </div>

          {/* Custom input */}
          <input
            type="number"
            placeholder="Enter your own amount (Ksh)"
            className="w-full px-4 py-3 mb-4 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-600 text-gray-900"
            onChange={(e) => setSelectedAmount(Number(e.target.value))}
          />

          {/* Currency selector */}
          <select className="w-full px-4 py-3 mb-6 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:border-blue-600">
            <option>Kenyan Shilling</option>
            <option>USD</option>
            <option>EUR</option>
          </select>

          {/* Donor Info Toggle */}
          <div className="mb-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={showDonorInfo}
                onChange={() => setShowDonorInfo(!showDonorInfo)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700 text-sm">
                I would like to share my basic information for a receipt and
                updates
              </span>
            </label>
          </div>

          {/* Donor Information (Expandable) */}
          {showDonorInfo && (
            <div className="animate-fadeIn">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Your Information
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="firstName"
                  value={donorInfo.firstName}
                  onChange={handleDonorChange}
                  placeholder="First name *"
                  className="px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-600 text-gray-900"
                />
                <input
                  type="text"
                  name="lastName"
                  value={donorInfo.lastName}
                  onChange={handleDonorChange}
                  placeholder="Last name *"
                  className="px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-600 text-gray-900"
                />
              </div>
              <input
                type="email"
                name="email"
                value={donorInfo.email}
                onChange={handleDonorChange}
                placeholder="Email Address *"
                className="w-full px-4 py-3 mb-4 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-600 text-gray-900"
              />
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="country"
                  value={donorInfo.country}
                  onChange={handleDonorChange}
                  placeholder="Country"
                  className="px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-600 text-gray-900"
                />
                <input
                  type="tel"
                  name="phone"
                  value={donorInfo.phone}
                  onChange={handleDonorChange}
                  placeholder="Phone number"
                  className="px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-blue-600 text-gray-900"
                />
              </div>
            </div>
          )}

          {/* Anonymous donation */}
          <div className="mb-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={() => setAnonymous(!anonymous)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700 text-sm">
                Keep my donation anonymous
              </span>
            </label>
          </div>

          {/* Donate button / Paystack flow */}
          {selectedAmount && selectedAmount > 0 ? (
            <PaystackWrapper
              amount={Math.round((selectedAmount || 0) * 100)}
              email={donorInfo.email || "donor@example.com"}
              firstName={donorInfo.firstName}
              lastName={donorInfo.lastName}
              currency={"KES"}
              reference={"don_" + Math.floor(Math.random() * 1000000000 + 1)}
              label={isMonthly ? "Donate monthly" : "Donate now"}
              onSuccess={async (res: any) => {
                try {
                  const verifyResp = await fetch(
                    `/api/verify/${res.reference}`
                  );
                  const verifyJson = await verifyResp.json();
                  if (
                    verifyJson.ok &&
                    verifyJson.data &&
                    verifyJson.data.data &&
                    verifyJson.data.data.status === "success"
                  ) {
                    if (isMonthly) {
                      // create subscription server-side
                      const subResp = await fetch(`/api/subscribe`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          reference: res.reference,
                          email: donorInfo.email,
                          amount: selectedAmount,
                        }),
                      });
                      const subJson = await subResp.json();
                      if (subJson.ok) {
                        alert(
                          "Thank you — your monthly subscription is active."
                        );
                      } else {
                        console.error("Subscription failed", subJson);
                        alert("Subscription creation failed. Contact support.");
                      }
                    } else {
                      const payload = {
                        reference: res.reference,
                        amount: selectedAmount,
                        currency: "KES",
                        email: donorInfo.email,
                        name: `${donorInfo.firstName} ${donorInfo.lastName}`,
                        metadata: verifyJson.data.data,
                        anonymous,
                        isMonthly,
                      };
                      await postDonationRecord(payload);
                      alert("Thank you — your donation was successful.");
                    }
                  } else {
                    console.error("Verification failed", verifyJson);
                    alert("Payment verification failed. Contact support.");
                  }
                } catch (err) {
                  console.error(err);
                  alert("An error occurred verifying your payment.");
                }
              }}
              onClose={() => {
                alert("Payment cancelled");
              }}
            />
          ) : (
            <button
              disabled
              className="w-full py-3 bg-gray-300 text-white font-bold rounded-xl cursor-not-allowed"
            >
              Continue to Payment
            </button>
          )}

          <p className="text-sm mt-4 text-gray-600">
            If you wish to donate using PayPal, please choose USD from the
            currency dropdown.
          </p>
        </div>
      </section>
    </main>
  );
}
