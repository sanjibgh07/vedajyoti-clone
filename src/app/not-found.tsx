import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components";

export default function NotFound() {
  return (
    <main>
      <SiteHeader />
      <section className="section">
        <div className="container">
          <h1 className="h1">404</h1>
          <p className="muted">This page is not in the catalog.</p>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/learn" style={{ color: "var(--primary)" }}>
              Go to Learn →
            </Link>
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
