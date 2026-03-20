import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { FadeUp } from "@/components/FadeUp";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1920&q=90";

const cards = [
  {
    title: "Give Monthly",
    description:
      "Join our monthly giving community. $30/month provides sustained funding for pediatric HIV programs. Cancel anytime.",
    button: "Start Giving",
    href: "/donate",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=90",
  },
  {
    title: "Donate Your Birthday",
    description:
      "Instead of gifts, ask friends and family to donate to Vivant. We'll give you everything you need to set up a fundraiser.",
    button: "Start a Fundraiser",
    href: "#",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=90",
  },
  {
    title: "Give Art",
    description:
      "Are you an artist or collector? Donate a piece for our art-philanthropy auctions. 100% of proceeds fund programs.",
    button: "Learn More",
    href: "#",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=90",
  },
  {
    title: "Join The Vanguard",
    description:
      "Our founding supporters cover all operating costs so 100% of public donations fund programs. The Vanguard is open to individuals committing $25,000+/year.",
    button: "Contact Us",
    href: "mailto:joinvivant@gmail.com",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=90",
  },
];

export const metadata = {
  title: "Get Involved — Vivant",
  description:
    "Every role matters. Give monthly, donate your birthday, give art, or join The Vanguard.",
};

export default function GetInvolvedPage() {
  return (
    <main>
      <PageHero title="Every role matters. Pick yours." image={HERO_IMAGE} />

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {cards.map((card, i) => (
              <FadeUp key={card.title} delay={i * 100}>
                <div className="group overflow-hidden rounded-2xl border border-black/5 bg-warm-gray">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-serif text-2xl font-semibold text-text mb-4">
                      {card.title}
                    </h3>
                    <p className="text-text-mid leading-relaxed mb-6">
                      {card.description}
                    </p>
                    <Link
                      href={card.href}
                      className="inline-block bg-teal text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-teal-dark transition-colors"
                    >
                      {card.button}
                    </Link>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-warm-gray">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Corporate Partners
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Matching gifts & cause marketing
            </h2>
            <p className="text-text-mid leading-relaxed text-lg">
              Vivant welcomes corporate partnerships, matching gift programs, and
              cause-marketing collaborations. Contact us at{" "}
              <a
                href="mailto:joinvivant@gmail.com"
                className="text-teal hover:text-teal-dark font-medium"
              >
                joinvivant@gmail.com
              </a>
              .
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-[60px] lg:py-[100px] px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <p className="text-teal uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Spread the Word
            </p>
            <h2 className="font-serif text-3xl font-semibold text-text mb-8">
              Tell one person about the children who are still here
            </h2>
            <p className="text-text-mid leading-relaxed text-lg mb-8">
              Share Vivant on social media. Follow us on Instagram and TikTok
              @vivant. The most powerful thing you can do costs nothing.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="px-6 py-3 rounded-full border-2 border-text/20 text-text font-semibold hover:border-teal hover:text-teal transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="px-6 py-3 rounded-full border-2 border-text/20 text-text font-semibold hover:border-teal hover:text-teal transition-colors"
              >
                TikTok
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
