import Link from "next/link";
import { LogoMark } from "./LogoMark";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/crisis", label: "The Crisis" },
  { href: "/mission", label: "Our Mission" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/donate", label: "Donate" },
];

export function Footer() {
  return (
    <footer className="py-20 px-6 bg-[#FAFAFA] border-t border-black/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          <div>
            <Link href="/" className="flex items-center">
              <LogoMark width={36} height={36} />
            </Link>
            <p className="text-text mt-4 font-serif text-lg">
              Until every child is free.
            </p>
            <p className="text-text-mid text-sm mt-3 leading-relaxed">
              A fiscally sponsored project of Community Initiatives, a 501(c)(3)
              nonprofit.
            </p>
          </div>
          <div>
            <p className="text-text font-medium text-sm mb-5">Pages</p>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-text-mid hover:text-teal text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-text font-medium text-sm mb-5">Contact</p>
            <a
              href="mailto:joinvivant@gmail.com"
              className="text-teal hover:text-teal-dark text-sm transition-colors block"
            >
              joinvivant@gmail.com
            </a>
            <p className="text-text font-medium text-sm mt-6 mb-4">Follow us</p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-text-mid hover:text-teal text-sm transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-text-mid hover:text-teal text-sm transition-colors"
              >
                TikTok
              </a>
              <a
                href="#"
                className="text-text-mid hover:text-teal text-sm transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
