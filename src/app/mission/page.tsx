import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { FadeUp } from "@/components/FadeUp";

const MISSION_HERO =
  "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1920&q=90";
const PARTNERS_IMAGE =
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=90";

export const metadata = {
  title: "Our Mission — Vivant",
  description:
    "Vivant is a youth-led campaign to fill the pediatric HIV funding gap. 100% of donations fund programs.",
};

export default function MissionPage() {
  return (
    <main>
      <PageHero
        title="We exist because the world broke a promise to its children."
        image={MISSION_HERO}
      />

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Mission Statement
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              We fund the organizations that save lives
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              Vivant is a youth-led campaign to fill the pediatric HIV funding
              gap created by PEPFAR cuts. We raise money through
              art-philanthropy, major gifts, corporate partnerships, and public
              giving. 100% of program donations flow as restricted grants to
              established implementing partners delivering pediatric HIV treatment
              in Africa. We don&apos;t build clinics. We don&apos;t ship drugs.
              We fund the organizations that do — and we make sure every dollar
              is accounted for.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-warm-gray">
        <div className="max-w-4xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              The 100% Model
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Every cent funds programs. No exceptions.
            </h2>
            <p className="text-text-mid leading-relaxed text-lg mb-12">
              All of Vivant&apos;s operating costs — staff, technology,
              marketing, events — are covered by a private group of founding
              supporters called The Vanguard. When you donate to Vivant, every
              cent funds programs. No exceptions. This is the same model used by
              charity:water, which has raised over $925 million with this
              approach.
            </p>
            <div className="bg-background rounded-2xl p-8 border border-black/5">
              <p className="font-serif text-4xl font-semibold text-teal">
                100%
              </p>
              <p className="text-text-mid mt-2">of your donation funds programs</p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-0">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[450px]">
          <Image
            src={PARTNERS_IMAGE}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center py-16 lg:py-24 px-6 lg:px-16 bg-background">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Our Partners
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Decades of experience in pediatric HIV
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              Vivant routes funds through established implementing partners with
              decades of experience in pediatric HIV. Our primary target partner
              is the Elizabeth Glaser Pediatric AIDS Foundation (EGPAF), which
              operates in 19 countries, has supported over 15,000 sites, and has
              reached over 35 million pregnant women with services to prevent
              mother-to-child HIV transmission.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-warm-gray">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Theory of Change
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-16">
              How we create impact
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FadeUp delay={100}>
              <div className="bg-background rounded-2xl p-8 border border-black/5">
                <span className="font-serif text-5xl font-bold text-teal/20 block mb-4">01</span>
                <h3 className="font-serif text-xl font-semibold text-text mb-4">
                  Private funding replaces public failure
                </h3>
                <p className="text-text-mid text-sm leading-relaxed">
                  When governments abandon children, people step in.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={200}>
              <div className="bg-background rounded-2xl p-8 border border-black/5">
                <span className="font-serif text-5xl font-bold text-teal/20 block mb-4">02</span>
                <h3 className="font-serif text-xl font-semibold text-text mb-4">
                  Art and storytelling make the invisible visible
                </h3>
                <p className="text-text-mid text-sm leading-relaxed">
                  The crisis is hidden. We bring it into the light.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={300}>
              <div className="bg-background rounded-2xl p-8 border border-black/5">
                <span className="font-serif text-5xl font-bold text-teal/20 block mb-4">03</span>
                <h3 className="font-serif text-xl font-semibold text-text mb-4">
                  Youth-led movements create political will
                </h3>
                <p className="text-text-mid text-sm leading-relaxed">
                  Young people refuse to accept that suffering is inevitable.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Nonpartisan Bridge
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Children dying of AIDS is not a partisan issue
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              PEPFAR was George W. Bush&apos;s signature initiative. HIV/AIDS
              has always been a progressive cause. Vivant exists in both spaces.
              We are not a political organization. We are a humanitarian one.
            </p>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
