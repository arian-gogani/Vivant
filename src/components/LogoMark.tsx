import Link from "next/link";

interface LogoMarkProps {
  className?: string;
  width?: number;
  height?: number;
  href?: string;
}

export function LogoMark({ className = "", width = 40, height = 40, href }: LogoMarkProps) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="Vivant"
      width={width}
      height={height}
      className={className}
    />
  );

  if (href) {
    return (
      <Link href={href} className="flex items-center transition-opacity hover:opacity-80">
        {img}
      </Link>
    );
  }

  return img;
}
