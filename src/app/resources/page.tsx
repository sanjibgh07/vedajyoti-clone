import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components";

export default function ResourcesPage() {
  return (
    <main>
      <SiteHeader active="resources" />
      <section className="section">
        <div className="container">
          <h1 className="h1">Resources</h1>
          <p className="muted">Study library and reference materials.</p>
          <ul style={{ marginTop: "1.5rem", lineHeight: 1.9 }}>
            <li>
              <Link href="/learn" style={{ color: "var(--primary)" }}>
                Learning programs
              </Link>
            </li>
            <li>
              <Link href="/learn/vedic-cards" style={{ color: "var(--primary)" }}>
                Vedic Cards
              </Link>
            </li>
            <li>
              <Link href="/learn/vedic-numerology" style={{ color: "var(--primary)" }}>
                Vedic Numerology
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
