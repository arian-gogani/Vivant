import Image from "next/image";
import { FadeUp } from "./FadeUp";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex flex-col justify-end overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        </div>
      )}
      {!image && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d1f1c] via-[#0a1614] to-[#050a09]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(42,157,143,0.18),transparent)]" />
        </>
      )}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-teal/30" />
      <div className="relative z-10 py-20 lg:py-28 px-6 max-w-4xl mx-auto w-full">
        <FadeUp>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
            {title}
          </h1>
        </FadeUp>
        {subtitle && (
          <FadeUp delay={100}>
            <p className="text-white/70 text-lg mt-6 max-w-2xl">{subtitle}</p>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
