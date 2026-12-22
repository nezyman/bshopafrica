import { SiteHeader, SiteFooter, SiteExtras } from "@/components/SiteShell";
import PageTransition from "@/components/PageTransition";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none" style={{ paddingTop: "var(--announce-h, 0px)" }}>
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter />
      <SiteExtras />
    </>
  );
}
