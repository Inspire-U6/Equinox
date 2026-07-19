"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import heroImage from "@/public/images/hero-horseman-meknes.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 inline-block rounded-full bg-cuir/10 px-4 py-1.5 text-sm font-medium text-cuir-dark">
            Surveillance équine par capteurs &amp; IA
          </p>
          <h1 className="font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-encre sm:text-5xl md:text-6xl">
            Sauvez votre cheval{" "}
            <span className="italic text-cuir">à temps</span>.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-encre/80">
            Nabd surveille en continu le comportement de vos chevaux et vous
            alerte — par email et SMS — dès les premiers signes de blessure ou
            de colique. Avant que ça ne devienne critique.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="rounded-full bg-cuir px-7 py-3.5 text-base font-semibold text-sable shadow-md shadow-cuir/20 transition-colors hover:bg-cuir-dark"
            >
              Protéger mes chevaux
            </Link>
            <a
              href="#comment-ca-marche"
              className="text-base font-semibold text-cuir-dark underline underline-offset-4 transition-colors hover:text-cuir"
            >
              Comment ça marche →
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-cuir-dark/20 ring-1 ring-cuir/10">
            <Image
              src={heroImage}
              alt="Cavalier marocain menant son cheval lors d'un rassemblement traditionnel à Meknès"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-encre/90 px-6 py-4 text-sable shadow-xl backdrop-blur sm:block">
            <p className="font-serif text-2xl font-semibold">24 / 7</p>
            <p className="text-xs text-sable/70">surveillance continue</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
