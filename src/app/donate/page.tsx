"use client";

import Image from "next/image";
import { useState } from "react";
import { FadeUp } from "@/components/FadeUp";

const amounts = [10, 25, 50, 100, 250];
const DONATE_IMAGE =
  "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=1920&q=90";

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [isMonthly, setIsMonthly] = useState(false);
  const [customAmount, setCustomAmount] = useState("");

  return (
    <main>
      <section className="relative min-h-[40vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={DONATE_IMAGE}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-teal/30" />
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-background -mt-16 relative z-10 rounded-t-3xl">
        <div className="max-w-2xl mx-auto">
          <FadeUp>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-text mb-4">
              100% funds programs. Zero exceptions.
            </h1>
            <p className="text-text-mid text-lg mb-12">
              Vivant&apos;s operations are funded separately. Your entire
              donation goes to saving children.
            </p>
          </FadeUp>

          <FadeUp delay={100}>
            <div className="flex gap-2 mb-6 p-1 bg-warm-gray rounded-lg w-fit">
              <button
                onClick={() => setIsMonthly(false)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  !isMonthly ? "bg-white text-text shadow-sm" : "text-text-mid"
                }`}
              >
                One-Time
              </button>
              <button
                onClick={() => setIsMonthly(true)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isMonthly ? "bg-white text-text shadow-sm" : "text-text-mid"
                }`}
              >
                Monthly
              </button>
            </div>
          </FadeUp>

          <FadeUp delay={200}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount("");
                  }}
                  className={`py-4 px-6 rounded-xl font-semibold text-lg transition-colors ${
                    selectedAmount === amount
                      ? "bg-teal text-white"
                      : "bg-warm-gray text-text hover:bg-teal/10"
                  }`}
                >
                  ${amount}
                </button>
              ))}
              <button
                onClick={() => {
                  setSelectedAmount(null);
                  setCustomAmount("");
                }}
                className={`py-4 px-6 rounded-xl font-semibold text-lg transition-colors col-span-2 sm:col-span-1 ${
                  selectedAmount === null ? "bg-teal text-white" : "bg-warm-gray text-text hover:bg-teal/10"
                }`}
              >
                Custom
              </button>
            </div>
          </FadeUp>

          {selectedAmount === null && (
            <FadeUp delay={250}>
              <div className="mb-8">
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full py-4 px-6 rounded-xl border-2 border-warm-gray bg-background text-text font-semibold text-lg focus:outline-none focus:border-teal transition-colors"
                />
              </div>
            </FadeUp>
          )}

          <FadeUp delay={300}>
            <a
              href="#"
              className="block w-full bg-teal text-white py-5 rounded-full font-semibold text-lg text-center hover:bg-teal-dark transition-colors"
            >
              Donate
            </a>
          </FadeUp>

          <FadeUp delay={400}>
            <p className="text-text-light text-sm mt-8 text-center">
              Vivant is a fiscally sponsored project of Community Initiatives, a
              501(c)(3) nonprofit. Donations are tax-deductible. EIN: [placeholder]
            </p>
          </FadeUp>

          <FadeUp delay={500}>
            <div className="mt-16 pt-16 border-t border-warm-gray">
              <h3 className="font-serif text-xl font-semibold text-text mb-8">
                Additional giving options
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl bg-warm-gray/50 border border-black/5">
                  <p className="font-semibold text-text">Give Crypto</p>
                  <p className="text-text-mid text-sm mt-1">
                    We accept 100+ cryptocurrencies.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-warm-gray/50 border border-black/5">
                  <p className="font-semibold text-text">Give from your DAF</p>
                  <p className="text-text-mid text-sm mt-1">
                    Use DAF Direct to give from your Donor Advised Fund.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-warm-gray/50 border border-black/5">
                  <p className="font-semibold text-text">Corporate Match</p>
                  <p className="text-text-mid text-sm mt-1">
                    Check if your employer matches charitable gifts.
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
