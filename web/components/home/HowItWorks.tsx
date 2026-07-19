"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Un capteur sur le cheval",
    description:
      "Un petit capteur de mouvement fixé au cheval enregistre en continu son activité — repos, marche, trot, galop, roulade.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
        <path
          d="M6 24h7l4-11 6 22 5-16 3 5h11"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "L'IA analyse le comportement",
    description:
      "Notre modèle reconnaît les postures et détecte les écarts par rapport au comportement normal du cheval — boiterie, agitation inhabituelle.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M24 15v9l6 5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Vous êtes alerté immédiatement",
    description:
      "Dès qu'un signe de blessure ou de colique apparaît, vous recevez un email et un SMS — en arabe — pour intervenir sans attendre.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
        <path
          d="M24 8c-6.6 0-12 5.4-12 12v7l-3 5h30l-3-5v-7c0-6.6-5.4-12-12-12z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M20 36a4 4 0 0 0 8 0"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="bg-sable-warm py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            Comment ça marche
          </h2>
          <p className="mt-4 text-lg text-encre/70">
            Trois étapes simples entre le mouvement de votre cheval et votre
            téléphone.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative rounded-3xl border border-cuir/10 bg-sable p-8 shadow-sm"
            >
              <span className="font-serif text-sm font-semibold text-cuir/50">
                {step.number}
              </span>
              <div className="mt-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-cuir/10 text-cuir-dark">
                {step.icon}
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold text-encre">
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-encre/70">
                {step.description}
              </p>
              {i < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 -right-4 hidden h-px w-8 bg-cuir/20 md:block"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
