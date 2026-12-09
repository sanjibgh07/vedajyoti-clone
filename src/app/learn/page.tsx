import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components";
import { programs } from "@/data/programs";

export default function LearnPage() {
  return (
    <main>
      <SiteHeader active="learn" />
      <section className="section">
        <div className="container">
          <h1 className="h1">Learn Vedic Sciences</h1>
          <p className="muted" style={{ marginBottom: "2.5rem" }}>
            Structured courses leading to verifiable credentials. All programs are free to study.
          </p>
          <div className="grid">
            {programs.map((program) => (
              <Link key={program.slug} href={`/learn/${program.slug}`} className="card">
                <h2>{program.title}</h2>
                <p className="muted">{program.description}</p>
                <div className="badges">
                  <span className="badge">Free</span>
                  <span className="badge">{program.tiers[0]?.courses ?? program.totalCourses} Courses</span>
                  <span className="badge">{program.tiers[0]?.lessons ?? program.totalLessons} Lessons</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
