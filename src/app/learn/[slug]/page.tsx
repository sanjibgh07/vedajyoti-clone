import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components";
import { getProgram, programs } from "@/data/programs";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  return (
    <main>
      <SiteHeader active="learn" />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <Link href="/learn" className="back">
            ← Back to Learning Programs
          </Link>
          <h1 className="h1">{program.title}</h1>
          <p className="muted">{program.description}</p>

          <div className="stats">
            <div>
              <div className="stat-num">{program.totalCourses}</div>
              <div className="stat-label">Courses</div>
            </div>
            <div>
              <div className="stat-num">{program.totalLessons}</div>
              <div className="stat-label">Lessons</div>
            </div>
            <div>
              <div className="stat-num">{program.totalQuizzes}</div>
              <div className="stat-label">Quizzes</div>
            </div>
          </div>

          <h2 className="h2">Learning Tiers</h2>
          {program.tiers
            .filter((t) => t.courses > 0)
            .map((tier) => (
              <Link
                key={tier.slug}
                href={`/learn/${program.slug}/${tier.slug}`}
                className="tier"
              >
                <div className="tier-top">
                  <h3 className="h3">{tier.name}</h3>
                  <span className="open">Open</span>
                </div>
                <p className="muted" style={{ marginBottom: "0.75rem" }}>
                  This tier includes all courses, lessons, and quizzes.
                </p>
                <div className="meta">
                  <span>{tier.courses} Courses</span>
                  <span>{tier.lessons} Lessons</span>
                  <span>{tier.quizzes} Quizzes</span>
                </div>
              </Link>
            ))}

          <div className="cert">
            <strong>Certificate Available:</strong> Complete all tiers to receive a
            verifiable certificate of completion.
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
