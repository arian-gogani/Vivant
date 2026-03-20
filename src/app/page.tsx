import Link from "next/link";
import Image from "next/image";
import { FadeUp } from "@/components/FadeUp";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1920&q=90";
const CTA_IMAGE =
  "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=1920&q=90";

export default function Home() {
  return (
    <main>
        {/* Hero - with image */}
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={HERO_IMAGE}
              alt=""
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 pt-24 pb-32">
            <FadeUp>
              <p className="text-white uppercase tracking-[0.35em] text-[11px] font-medium mb-8">
                A campaign to save children
              </p>
            </FadeUp>
            <FadeUp delay={100}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.08] mb-8">
                9,000 children are dead.{" "}
                <span className="text-teal-light italic">The world moved on.</span>{" "}
                We didn&apos;t.
              </h1>
            </FadeUp>
            <FadeUp delay={200}>
              <p className="text-white/70 text-lg sm:text-xl max-w-2xl mb-14 leading-relaxed">
                PEPFAR—the largest HIV/AIDS program in history—had its pediatric
                funding gutted. We&apos;re a youth-led campaign fighting to
                restore it. Until every child is free.
              </p>
            </FadeUp>
            <FadeUp delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 mb-24">
                <Link
                  href="/donate"
                  className="bg-teal text-white px-10 py-4 rounded-full font-semibold hover:bg-teal-dark transition-colors text-center"
                >
                  Give Now
                </Link>
                <Link
                  href="/#how-it-works"
                  className="border border-white/30 text-white px-10 py-4 rounded-full font-semibold hover:bg-white/5 transition-colors text-center"
                >
                  Learn More
                </Link>
              </div>
            </FadeUp>
            <FadeUp delay={400}>
              <div className="flex flex-col sm:flex-row gap-12 sm:gap-16 pt-16 border-t border-white/10">
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-teal-light">
                    $2.5B
                  </p>
                  <p className="text-white/50 text-sm mt-1 tracking-wide">
                    stripped
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-teal-light">
                    9,000+
                  </p>
                  <p className="text-white/50 text-sm mt-1 tracking-wide">
                    children dead
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-teal-light">
                    6M
                  </p>
                  <p className="text-white/50 text-sm mt-1 tracking-wide">
                    projected infections
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Crisis - pure typography */}
        <section id="crisis" className="py-32 lg:py-40 px-6 bg-[#0A0A0A] text-white">
          <div className="max-w-4xl mx-auto">
            <FadeUp>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-20">
                The largest HIV/AIDS program in history was gutted. Children are
                paying the price.
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <FadeUp delay={100}>
                <div className="py-10 px-8 border-l-2 border-[#E85D5D]">
                  <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#E85D5D] tabular-nums">
                    93K+
                  </p>
                  <p className="text-white/60 mt-2 text-sm">adults dead</p>
                </div>
              </FadeUp>
              <FadeUp delay={200}>
                <div className="py-10 px-8 border-l-2 border-[#E85D5D]">
                  <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#E85D5D] tabular-nums">
                    4M
                  </p>
                  <p className="text-white/60 mt-2 text-sm">
                    additional deaths projected
                  </p>
                </div>
              </FadeUp>
              <FadeUp delay={300}>
                <div className="py-10 px-8 border-l-2 border-[#E85D5D]">
                  <p className="font-mono text-4xl sm:text-5xl font-semibold text-[#E85D5D] tabular-nums">
                    $6.7B
                  </p>
                  <p className="text-white/60 mt-2 text-sm">
                    Global Fund shortfall
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* How It Works - clean columns, no images */}
        <section id="how-it-works" className="py-32 lg:py-40 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <FadeUp>
              <p className="text-teal uppercase tracking-[0.3em] text-[11px] font-semibold mb-6">
                Our Model
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-text mb-24">
                How it works
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 lg:gap-16">
              <FadeUp>
                <div className="relative pl-4">
                  <span className="font-serif text-[7rem] font-bold text-teal/[0.08] absolute -top-8 -left-2 leading-none">
                    01
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-text mb-6 mt-4">
                    You Give
                  </h3>
                  <p className="text-text-mid leading-relaxed text-[15px]">
                    Every dollar you donate goes directly to programs that save
                    children&apos;s lives.
                  </p>
                </div>
              </FadeUp>
              <FadeUp delay={100}>
                <div className="relative pl-4">
                  <span className="font-serif text-[7rem] font-bold text-teal/[0.08] absolute -top-8 -left-2 leading-none">
                    02
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-text mb-6 mt-4">
                    We Fund
                  </h3>
                  <p className="text-text-mid leading-relaxed text-[15px]">
                    We channel funds to proven pediatric HIV programs where
                    they&apos;re needed most.
                  </p>
                </div>
              </FadeUp>
              <FadeUp delay={200}>
                <div className="relative pl-4">
                  <span className="font-serif text-[7rem] font-bold text-teal/[0.08] absolute -top-8 -left-2 leading-none">
                    03
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-text mb-6 mt-4">
                    Children Live
                  </h3>
                  <p className="text-text-mid leading-relaxed text-[15px]">
                    Treatment, prevention, and care reach the children who need
                    it most.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Promise */}
        <section className="py-32 lg:py-40 px-6 bg-warm-gray">
          <div className="max-w-4xl mx-auto text-center">
            <FadeUp>
              <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-text leading-tight">
                <span className="text-teal">100%</span> of your donation funds
                programs.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* CTA - with image */}
        <section
          id="donate"
          className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0">
            <Image
              src={CTA_IMAGE}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <FadeUp>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-tight mb-12">
                They&apos;re still here. Are you?
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <Link
                href="/donate"
                className="inline-block bg-white text-teal-dark px-14 py-5 rounded-full font-semibold text-lg hover:bg-white/95 transition-colors"
              >
                Give Now
              </Link>
            </FadeUp>
          </div>
        </section>
    </main>
  );
}
