import { createFileRoute, Link, redirect, useRouter } from "@tanstack/react-router";
import { SignOutButton } from "@lovable.dev/lovable-auth-js";
import { lovable } from "@/integrations/lovable-client";
import { getAdminStatus, getPortfolio } from "@/lib/portfolio.functions";
import Dashboard from "@/components/admin/Dashboard";

export const Route = createFileRoute("/admin")({
  beforeLoad: ({ context }) => {
    if (!context.session) throw redirect({ to: "/sign-in" });
  },
  loader: async () => {
    const [status, content] = await Promise.all([
      getAdminStatus()
        .then((result) => ({ isAdmin: result.isAdmin, checkFailed: false }))
        .catch((error: unknown) => {
          console.error("Admin check failed", error);
          return { isAdmin: false, checkFailed: true };
        }),
      getPortfolio(),
    ]);
    return { ...status, content };
  },
  head: () => ({
    meta: [
      { title: "Dashboard — Essam Felemban" },
      { name: "description", content: "Private dashboard for editing the portfolio." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dashboard — Essam Felemban" },
      { property: "og:description", content: "Private dashboard for editing the portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6 text-center text-sm text-[var(--muted-text)]">
      The dashboard could not load. Please refresh the page.
    </div>
  ),
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted-text)]">
      Page not found.
    </div>
  ),
});

function AdminPage() {
  const { isAdmin, checkFailed, content } = Route.useLoaderData();
  const router = useRouter();

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5">
        <div className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--card)] p-8 text-center">
          <h1 className="text-xl font-semibold text-[var(--text)]">
            {checkFailed ? "Could not check your access" : "No dashboard access"}
          </h1>
          <p className="mt-2 text-sm text-[var(--muted-text)]">
            {checkFailed
              ? "Something went wrong while checking this account. Please try again."
              : "This account does not have dashboard access."}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-[var(--line)] px-4 py-2 text-sm text-[var(--text)]"
            >
              Back to site
            </Link>
            <SignOutButton
              client={lovable.auth}
              callbackURL="/"
              onSignedOut={() => {
                void router.invalidate();
              }}
            >
              <button
                type="button"
                className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)]"
              >
                Sign out
              </button>
            </SignOutButton>
          </div>
        </div>
      </main>
    );
  }

  return <Dashboard initialContent={content} />;
}
