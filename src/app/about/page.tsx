import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { FadeUp } from "@/components/FadeUp";

const ABOUT_HERO =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=90";
const ART_IMAGE =
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1200&q=90";

export const metadata = {
  title: "About — Vivant",
  description:
    "Founded by a 15-year-old who refused to look away. Learn about Vivant's founder and mission.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="Founded by a 15-year-old who refused to look away."
        image={ABOUT_HERO}
      />

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
                <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
                  Founder
                </p>
                <h2 className="font-serif text-3xl font-semibold text-text mb-8">
                  Arian Gogani
                </h2>
                <p className="text-text-mid leading-relaxed text-lg mb-6">
                  Arian Gogani is a 15-year-old artist, technologist, and
                  entrepreneur from Northern California. He is a renowned fine
                  artist and the CEO of Nobulex, a cryptographic AI agent trust
                  protocol. He is also the CEO of ER Dentist, a platform for
                  urgent care in dentistry.
                </p>
                <p className="text-text-mid leading-relaxed text-lg">
                  Arian founded Vivant because he believes that when governments
                  abandon children, it falls to people — especially young people
                  — to fill the gap. He brings to Vivant the same conviction that
                  drives all his work: that the world&apos;s hardest problems are
                  solved not by institutions, but by individuals who refuse to
                  accept that suffering is inevitable.
                </p>
          </FadeUp>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-0">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[450px] order-2 lg:order-1">
          <Image
            src={ART_IMAGE}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center py-16 lg:py-24 px-6 lg:px-16 order-1 lg:order-2 bg-warm-gray">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Why Art
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Art makes the invisible visible
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              Arian is an amazing artist, and his fine art practice is central to
              Vivant&apos;s fundraising model. Original works, limited-edition
              prints, and headline auction pieces fund the campaign through
              art-philanthropy events. Art makes the invisible visible. That is
              Vivant&apos;s thesis.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Board & Team
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Join our founding board
            </h2>
            <p className="text-text-mid leading-relaxed text-lg mb-8">
              Vivant is building its founding board and advisory council. If you
              are interested in joining, contact us.
            </p>
            <a
              href="mailto:joinvivant@gmail.com"
              className="inline-block bg-teal text-white px-8 py-3 rounded-full font-semibold hover:bg-teal-dark transition-colors"
            >
              joinvivant@gmail.com
            </a>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-warm-gray">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Transparency
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Fiscally sponsored. Tax-deductible.
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              Vivant is a fiscally sponsored project of Community Initiatives, a
              501(c)(3) nonprofit organization. All donations are tax-deductible.
              Financial reports will be published annually.
            </p>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
