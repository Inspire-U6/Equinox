import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-cuir/10 bg-sable/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-cuir-dark">
            Nabd
          </span>
          <span className="font-serif text-lg text-cuir/70" dir="rtl">
            نبض
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-encre/80 md:flex">
          <a href="#comment-ca-marche" className="transition-colors hover:text-cuir-dark">
            Comment ça marche
          </a>
          <a href="#confiance" className="transition-colors hover:text-cuir-dark">
            Pourquoi Nabd
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-encre/80 transition-colors hover:text-cuir-dark sm:block"
          >
            Connexion
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-cuir px-5 py-2.5 text-sm font-semibold text-sable shadow-sm transition-colors hover:bg-cuir-dark"
          >
            Inscription
          </Link>
        </div>
      </div>
    </header>
  );
}
