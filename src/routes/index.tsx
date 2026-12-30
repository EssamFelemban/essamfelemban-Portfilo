import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { portfolioQueryOptions } from "@/lib/portfolio-query";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Experience from "@/components/portfolio/Experience";
import Projects from "@/components/portfolio/Projects";
import Certifications from "@/components/portfolio/Certifications";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const TITLE = "Essam Felemban — Software Developer | IT Professional";
const DESCRIPTION =
  "Portfolio of Essam Felemban, Software Developer and IT Professional based in Saudi Arabia. Software development, IT operations, Oracle Fusion Cloud ERP, and cybersecurity.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(portfolioQueryOptions),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="flex min-h-screen items-center justify-center px-6 text-center text-sm text-[var(--muted-text)]">
      {error instanceof Error ? "The page could not load. Please refresh." : "Something went wrong."}
    </div>
  ),
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center text-sm text-[var(--muted-text)]">
      Page not found.
    </div>
  ),
});

function Index() {
  const { data: content } = useSuspenseQuery(portfolioQueryOptions);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar navLinks={content.navLinks} profile={content.profile} />
      <main>
        <Hero profile={content.profile} />
        <About about={content.about} focusAreas={content.focusAreas} />
        <Skills skillGroups={content.skillGroups} />
        <Experience experiences={content.experiences} />
        <Projects projects={content.projects} />
        <Certifications certifications={content.certifications} />
        <Contact contact={content.contact} links={content.contactLinks} />
      </main>
      <Footer profile={content.profile} />
    </div>
  );
}
