import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { SignInButton } from "@lovable.dev/lovable-auth-js";
import { ShieldCheck } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";

type SignInSearch = { error?: string; error_description?: string };

export const Route = createFileRoute("/sign-in")({
  validateSearch: (search: Record<string, unknown>): SignInSearch => {
    const error = search["error"];
    const description = search["error_description"];
    return {
      ...(typeof error === "string" ? { error } : {}),
      ...(typeof description === "string" ? { error_description: description } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Sign in — Essam Felemban" },
      { name: "description", content: "Owner sign-in for the portfolio dashboard." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Sign in — Essam Felemban" },
      { property: "og:description", content: "Owner sign-in for the portfolio dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignInPage,
});

function SignInPage() {
  const router = useRouter();
  const search = Route.useSearch();
  const { data: session } = lovable.auth.useSession();
  const failed = Boolean(search.error);

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--card)] p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--chip)] text-[var(--accent)]">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <h1 className="mt-5 text-xl font-semibold tracking-tight text-[var(--text)]">
          Owner sign-in
        </h1>
        <p className="mt-2 text-sm text-[var(--muted-text)]">
          This area is only for the site owner. Sign in to edit the portfolio.
        </p>

        {failed ? (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-left text-sm text-red-300"
          >
            <p>
              {search.error === "access_denied"
                ? "This account is not allowed to sign in here."
                : "Sign-in did not complete."}
            </p>
            {search.error_description ? (
              <p className="mt-1 text-xs opacity-80">{search.error_description}</p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex flex-col items-center gap-3">
          {session ? (
            <Link
              to="/admin"
              className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
            >
              Open dashboard
            </Link>
          ) : (
            <SignInButton
              client={lovable.auth}
              callbackURL="/admin"
              errorCallbackURL="/sign-in"
              locale="en"
              onSignedIn={() => {
                void router.invalidate();
              }}
              render={(props, { pending, error }) => (
                <>
                  <button
                    type="button"
                    {...props}
                    className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
                  >
                    {pending ? "Opening…" : failed ? "Try again" : "Sign in"}
                  </button>
                  {error ? (
                    <p role="alert" className="text-xs text-red-300">
                      {error.message}
                    </p>
                  ) : null}
                </>
              )}
            />
          )}
          <Link to="/" className="text-xs text-[var(--muted-text)] hover:text-[var(--text)]">
            ← Back to site
          </Link>
        </div>
      </div>
    </main>
  );
}
