"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import AuthShell from "@/components/auth/AuthShell";
import loginImage from "@/public/images/cheval-sellerie.jpg";
import { login } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-cuir px-6 py-3 text-base font-semibold text-sable shadow-md shadow-cuir/20 transition-colors hover:bg-cuir-dark disabled:opacity-60"
    >
      {pending ? "Connexion…" : "Se connecter"}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useActionState(login, undefined);

  return (
    <AuthShell
      title="Bon retour"
      subtitle="Connectez-vous pour retrouver vos chevaux."
      image={loginImage}
      imageAlt="Sellerie traditionnelle marocaine ornant un cheval"
      footerText="Pas encore de compte ?"
      footerLinkHref="/signup"
      footerLinkLabel="Créer un compte"
    >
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
            autoComplete="current-password"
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
    </AuthShell>
  );
}
