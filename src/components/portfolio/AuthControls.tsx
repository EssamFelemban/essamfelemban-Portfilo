import { Link, useRouter } from "@tanstack/react-router";
import { SignInButton, SignOutButton } from "@lovable.dev/lovable-auth-js";
import { LayoutDashboard, LogOut } from "lucide-react";
import { lovable } from "@/integrations/lovable-client";

const outline =
  "inline-flex items-center gap-2 rounded-lg border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-dim)]";

/** Sign in for the site owner; once signed in, a way to the dashboard and out. */
export default function AuthControls() {
  const router = useRouter();
  const { data: session } = lovable.auth.useSession();

  if (session) {
    return (
      <>
        <Link to="/admin" className={outline}>
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </Link>
        <SignOutButton
          client={lovable.auth}
          callbackURL="/"
          onSignedOut={() => {
            void router.invalidate();
          }}
        >
          <button type="button" aria-label="Sign out" title="Sign out" className={outline}>
            <LogOut className="h-4 w-4" />
          </button>
        </SignOutButton>
      </>
    );
  }

  return (
    <SignInButton
      client={lovable.auth}
      callbackURL="/admin"
      errorCallbackURL="/sign-in"
      locale="en"
      onSignedIn={() => {
        void router.invalidate();
      }}
      render={(props, { error }) => (
        <>
          <button type="button" {...props} className={outline}>
            Sign in
          </button>
          {error ? (
            <span role="alert" className="text-xs text-red-300">
              {error.message}
            </span>
          ) : null}
        </>
      )}
    />
  );
}
