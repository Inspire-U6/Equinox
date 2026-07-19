import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthShell({
  title,
  subtitle,
  image,
  imageAlt,
  footerText,
  footerLinkHref,
  footerLinkLabel,
  children,
}: {
  title: string;
  subtitle: string;
  image: StaticImageData;
  imageAlt: string;
  footerText: string;
  footerLinkHref: string;
  footerLinkLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 md:px-16 md:py-12">
        <Link href="/" className="flex items-baseline gap-2 self-start">
          <span className="font-serif text-2xl font-semibold tracking-tight text-cuir-dark">
            Nabd
          </span>
          <span className="font-serif text-lg text-cuir/70" dir="rtl">
            نبض
          </span>
        </Link>

        <div className="mx-auto w-full max-w-sm py-12">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-encre">
            {title}
          </h1>
          <p className="mt-2 text-encre/70">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </div>

        <p className="text-center text-sm text-encre/60">
          {footerText}{" "}
          <Link
            href={footerLinkHref}
            className="font-semibold text-cuir-dark underline underline-offset-4 hover:text-cuir"
          >
            {footerLinkLabel}
          </Link>
        </p>
      </div>

      <div className="relative hidden md:block">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-encre/50 via-transparent to-transparent" />
      </div>
    </div>
  );
}
