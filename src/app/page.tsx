import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components";
import { programs } from "@/data/programs";

export default function HomePage() {
  return (
    <main>
      <SiteHeader active="home" />
      <section className="section">
        <div className="container">
          <h1 className="h1">VedaJyoti Clone</h1>
          <p className="muted" style={{ marginBottom: "2rem" }}>
            Structured learning in Vedic sciences. All programs are free to study.
          </p>
          <div className="grid">
            {programs.map((p) => (
              <Link key={p.slug} href={`/learn/${p.slug}`} className="card">
                <h2>{p.title}</h2>
                <p className="muted">{p.description}</p>
                <div className="badges">
                  <span className="badge">Free</span>
                  <span className="badge">{p.totalCourses} Courses</span>
                  <span className="badge">{p.totalLessons} Lessons</span>
                </div>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "2rem" }}>
            <Link href="/learn" style={{ color: "var(--primary)" }}>
              Browse all learning programs →
            </Link>
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
