import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components";
import {
  coursesForTier,
  getTier,
  programs,
} from "@/data/programs";

export function generateStaticParams() {
  const params: { slug: string; tier: string }[] = [];
  for (const p of programs) {
    for (const t of p.tiers) {
      if (t.courses > 0) params.push({ slug: p.slug, tier: t.slug });
    }
  }
  return params;
}

export default async function TierPage({
  params,
}: {
  params: Promise<{ slug: string; tier: string }>;
}) {
  const { slug, tier: tierSlug } = await params;
  const found = getTier(slug, tierSlug);
  if (!found) notFound();
  const { program, tier } = found;
  const courses = coursesForTier(slug, tierSlug);

  return (
    <main>
      <SiteHeader active="learn" />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <Link href={`/learn/${program.slug}`} className="back">
            ← Back to {program.title}
          </Link>
          <h1 className="h1">
            {program.title} · {tier.name}
          </h1>
          <p className="muted">
            {tier.courses} courses · {tier.lessons} lessons · {tier.quizzes} quizzes
          </p>

          <h2 className="h2">Courses</h2>
          <div className="list">
            {courses.map((course) => (
              <Link
                key={course.slug}
                href={`/learn/${program.slug}/${tier.slug}/${course.slug}`}
                className="card"
              >
                <h3 className="h3">{course.title}</h3>
                <p className="muted">{course.description}</p>
                <div className="badges">
                  <span className="badge">{course.lessons} Lessons</span>
                  <span className="badge">Open</span>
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
