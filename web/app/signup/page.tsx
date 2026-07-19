"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import AuthShell from "@/components/auth/AuthShell";
import signupImage from "@/public/images/fantasia-fes.jpg";
import { signup } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-cuir px-6 py-3 text-base font-semibold text-sable shadow-md shadow-cuir/20 transition-colors hover:bg-cuir-dark disabled:opacity-60"
    >
      {pending ? "Création…" : "Créer mon compte"}
    </button>
  );
}

export default function SignupPage() {
  const [state, formAction] = useActionState(signup, undefined);

  return (
    <AuthShell
      title="Protégez vos chevaux"
      subtitle="Créez votre compte éleveur en quelques secondes."
      image={signupImage}
      imageAlt="Cavaliers marocains lors d'une fantasia traditionnelle à Fès"
      footerText="Déjà un compte ?"
      footerLinkHref="/login"
      footerLinkLabel="Se connecter"
    >
      {state?.message ? (
        <p className="rounded-xl bg-normal-bg px-4 py-3 text-sm text-normal-fg">
          {state.message}
        </p>
      ) : (
        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-encre"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-xl border border-cuir/20 bg-sable px-4 py-2.5 text-encre outline-none transition-colors focus:border-cuir"
              placeholder="vous@exemple.com"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-encre"
            >
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full rounded-xl border border-cuir/20 bg-sable px-4 py-2.5 text-encre outline-none transition-colors focus:border-cuir"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label
              htmlFor="confirmation"
              className="mb-1.5 block text-sm font-medium text-encre"
            >
              Confirmer le mot de passe
            </label>
            <input
              id="confirmation"
              name="confirmation"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full rounded-xl border border-cuir/20 bg-sable px-4 py-2.5 text-encre outline-none transition-colors focus:border-cuir"
              placeholder="••••••••"
            />
          </div>

          {state?.error && (
            <p className="rounded-xl bg-alerte-bg px-4 py-2.5 text-sm text-alerte-fg">
              {state.error}
            </p>
          )}

          <SubmitButton />
        </form>
      )}
    </AuthShell>
  );
}
