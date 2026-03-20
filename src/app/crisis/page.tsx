import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FadeUp } from "@/components/FadeUp";

export const metadata = {
  title: "The PEPFAR Crisis — Vivant",
  description:
    "The worst crisis in global HIV/AIDS funding in two decades. Learn what happened to PEPFAR and why children are paying the price.",
};

export default function CrisisPage() {
  return (
    <main>
      <PageHero
        title="The Worst Crisis in Global HIV/AIDS Funding in Two Decades"
      />

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              What Happened
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              $2.5 billion stripped overnight
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              In 2025, the U.S. government gutted PEPFAR — the President&apos;s
              Emergency Plan for AIDS Relief — the largest global health program
              in history. Created by President George W. Bush in 2003, PEPFAR
              had saved an estimated 25 million lives and was the single most
              successful American foreign aid initiative ever. Then $2.5 billion
              was stripped from HIV programs virtually overnight.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-[#0A0A0A] text-white">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <p className="text-teal-light/80 uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              The Human Cost
            </p>
            <h2 className="font-serif text-3xl font-semibold mb-8">
              The safety net is gone
            </h2>
          </FadeUp>
          <FadeUp delay={100}>
            <p className="text-white/80 leading-relaxed text-lg mb-16 max-w-3xl">
              An estimated 93,000+ adults and 9,000+ children have died from
              service disruptions since January 2025. UNAIDS projects up to 6
              million additional infections and 4 million additional deaths by
              2029 if funding is not restored. The Global Fund&apos;s 8th
              Replenishment fell $6.66 billion short of its $18 billion target.
              The UK cut aid by 40%. The Netherlands cut assistance by 70%.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <FadeUp delay={200}>
              <div className="py-10 px-8 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#E85D5D] tabular-nums">
                  93K+
                </p>
                <p className="text-white/60 text-sm mt-2">adults dead</p>
              </div>
            </FadeUp>
            <FadeUp delay={300}>
              <div className="py-10 px-8 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#E85D5D] tabular-nums">
                  9,000+
                </p>
                <p className="text-white/60 text-sm mt-2">children dead</p>
              </div>
            </FadeUp>
            <FadeUp delay={400}>
              <div className="py-10 px-8 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#E85D5D] tabular-nums">
                  $6.66B
                </p>
                <p className="text-white/60 text-sm mt-2">Global Fund shortfall</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-warm-gray">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              What This Means for Children
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Clinics closing. Drugs running out.
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              Every week, nearly 10,000 young people become newly infected with
              HIV. Without treatment, a child born with HIV has a 50% chance of
              dying before age two. PEPFAR was preventing mother-to-child
              transmission across sub-Saharan Africa. Those programs are now
              collapsing. Clinics are closing. Drug supplies are running out.
              Health workers are being laid off. Children who were days away
              from treatment are now dying.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-[#0A0A0A] text-white">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal-light/80 uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Why No One Is Talking About It
            </p>
            <h2 className="font-serif text-3xl font-semibold mb-8">
              A slow bureaucratic strangulation
            </h2>
            <p className="text-white/80 leading-relaxed text-lg">
              The PEPFAR cuts happened quietly. There was no single dramatic
              event — just a slow bureaucratic strangulation. USAID is being
              restructured. Bilateral compacts are replacing NGO partnerships.
              NIH terminated 191 HIV grants worth over $200 million. The
              world&apos;s attention moved to other crises. The children
              didn&apos;t.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-gradient-to-br from-teal/10 to-teal/5">
        <div className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-text mb-10">
              This is why Vivant exists.
            </p>
            <Link
              href="/donate"
              className="inline-block bg-teal text-white px-12 py-4 rounded-full font-semibold hover:bg-teal-dark transition-colors"
            >
              Donate Now
            </Link>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
