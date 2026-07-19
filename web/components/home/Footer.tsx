import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-cuir/10 bg-sable-warm">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl font-semibold text-cuir-dark">
                Nabd
              </span>
              <span className="font-serif text-base text-cuir/70" dir="rtl">
                نبض
              </span>
            </div>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-encre/60">
              Surveillance équine par capteurs et intelligence artificielle,
              pensée pour les éleveurs marocains.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-encre">Produit</p>
              <ul className="mt-3 space-y-2 text-sm text-encre/60">
                <li>
                  <a href="#comment-ca-marche" className="hover:text-cuir-dark">
                    Comment ça marche
                  </a>
                </li>
                <li>
                  <a href="#confiance" className="hover:text-cuir-dark">
                    Pourquoi Nabd
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-encre">Compte</p>
              <ul className="mt-3 space-y-2 text-sm text-encre/60">
                <li>
                  <Link href="/login" className="hover:text-cuir-dark">
                    Connexion
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-cuir-dark">
                    Inscription
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-cuir/10 pt-6 text-xs text-encre/50">
          © {new Date().getFullYear()} Nabd. Projet réalisé dans le cadre
          d&apos;un hackathon.
        </div>
      </div>
    </footer>
  );
}
