"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import photo from "@/public/images/eleveur-app-telephone.png";

const points = [
  "Statut de chaque cheval en un coup d'œil, en français ou en arabe",
  "Alertes par email et SMS dès les premiers signes anormaux",
  "Aucune expertise technique requise pour l'éleveur",
];

export default function ProductShowcase() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative order-1"
        >
          <div className="relative aspect-[11/6] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-cuir-dark/20 ring-1 ring-cuir/10">
            <Image
              src={photo}
              alt="Éleveur marocain souriant avec son cheval, tenant son téléphone qui affiche le statut « Normal » sur Nabd"
              fill
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-normal-bg px-6 py-4 text-normal-fg shadow-xl backdrop-blur sm:block">
            <p className="font-serif text-lg font-semibold">✓ Normal</p>
            <p className="text-xs text-normal-fg/70">mis à jour à l&apos;instant</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="order-2"
        >
          <p className="mb-4 inline-block rounded-full bg-cuir/10 px-4 py-1.5 text-sm font-medium text-cuir-dark">
            Déjà entre les mains des éleveurs
          </p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            Le pouls de votre cheval, dans votre poche.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-encre/80">
            Où que vous soyez, ouvrez l&apos;application et retrouvez
            immédiatement l&apos;état de chaque cheval de votre élevage —
            sain, à surveiller, ou en alerte.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-encre/80">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cuir/15 text-xs font-bold text-cuir-dark">
                  ✓
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
