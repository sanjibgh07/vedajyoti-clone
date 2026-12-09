import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components";
import {
  coursesForTier,
  getTier,
  lessonsForCourse,
  programs,
} from "@/data/programs";

export function generateStaticParams() {
  const params: { slug: string; tier: string; course: string }[] = [];
  for (const p of programs) {
    for (const t of p.tiers) {
      if (t.courses <= 0) continue;
      const courses = coursesForTier(p.slug, t.slug).slice(0, Math.min(t.courses, 20));
      for (const c of courses) {
        params.push({ slug: p.slug, tier: t.slug, course: c.slug });
      }
    }
  }
  return params;
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string; tier: string; course: string }>;
}) {
  const { slug, tier: tierSlug, course: courseSlug } = await params;
  const found = getTier(slug, tierSlug);
  if (!found) notFound();
  const { program, tier } = found;
  const courses = coursesForTier(slug, tierSlug);
  const course = courses.find((c) => c.slug === courseSlug);
  if (!course) notFound();
  const lessons = lessonsForCourse(slug, tierSlug, courseSlug).slice(
    0,
    Math.min(course.lessons, 30)
  );

  return (
    <main>
      <SiteHeader active="learn" />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <Link href={`/learn/${program.slug}/${tier.slug}`} className="back">
            ← Back to {tier.name} courses
          </Link>
          <h1 className="h1">{course.title}</h1>
          <p className="muted">{course.description}</p>

          <h2 className="h2">Lessons</h2>
          {lessons.map((lesson) => (
            <article key={lesson.slug} className="lesson" id={lesson.slug}>
              <h3>{lesson.title}</h3>
              {lesson.body.split("\n\n").map((para, idx) => (
                <p key={idx} className="prose" style={{ marginTop: idx ? "0.75rem" : 0 }}>
                  {para}
                </p>
              ))}
            </article>
          ))}
          {course.lessons > lessons.length && (
            <p className="muted">
              Showing first {lessons.length} of {course.lessons} lessons in this course.
            </p>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
