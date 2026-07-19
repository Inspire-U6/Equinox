"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import eleveurImage from "@/public/images/eleveur-cheval.jpg";

const stats = [
  {
    value: "10 %",
    label: "des chevaux vivent au moins un épisode de colique chaque année.",
  },
  {
    value: "31 %",
    label:
      "des décès chez les chevaux de 1 à 20 ans sont causés par la colique — la première cause de mortalité équine.",
  },
  {
    value: "11 %",
    label:
      "des coliques sont fatales lorsqu'elles ne sont pas prises en charge à temps.",
  },
];

export default function Stats() {
  return (
    <section id="confiance" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            La colique et la blessure ne préviennent pas.
          </h2>
          <p className="mt-4 text-lg text-encre/70">
            Ce sont deux causes majeures et souvent silencieuses de perte de
            chevaux — la détection humaine arrive trop souvent trop tard.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="rounded-3xl bg-cuir-dark px-8 py-9 text-sable"
            >
              <p className="font-serif text-5xl font-semibold">{stat.value}</p>
              <p className="mt-3 leading-relaxed text-sable/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-right text-xs text-encre/50">
          Sources : USDA APHIS NAHMS Equine Study (2015) · Tinker et al.,
          Equine Veterinary Journal (1997)
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid items-center gap-10 rounded-[2rem] bg-sable-warm p-8 md:grid-cols-[0.9fr_1.1fr] md:p-12"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={eleveurImage}
              alt="Éleveur marocain menant son cheval par la bride"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-serif text-2xl leading-snug text-encre italic sm:text-3xl">
              « Avec Nabd, un éleveur peut sauver son cheval à temps — avant
              que la blessure ou la colique ne devienne critique. »
            </p>
            <p className="mt-6 leading-relaxed text-encre/70">
              Conçu pour les éleveurs et propriétaires de chevaux marocains,
              Nabd tourne en continu à vos côtés, veille sur chaque cheval et
              vous prévient dès qu&apos;une intervention rapide peut faire la
              différence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
