import {
  formatLessonBody,
  getCourseTemplate,
  getLessonsForCourseTemplate,
} from "./curriculum";

export type Tier = {
  name: string;
  slug: string;
  courses: number;
  lessons: number;
  quizzes: number;
};

export type Program = {
  slug: string;
  title: string;
  description: string;
  tiers: Tier[];
  totalCourses: number;
  totalLessons: number;
  totalQuizzes: number;
};

function tier(name: string, courses: number, lessons: number, quizzes: number): Tier {
  return {
    name,
    slug: name.toLowerCase(),
    courses,
    lessons,
    quizzes,
  };
}

export const programs: Program[] = [
  {
    slug: "vedic-cards",
    title: "Vedic Cards",
    description:
      "The Vedic Card system – planets, houses, elements combine in cards, spread reading, and interpretation.",
    tiers: [
      tier("Foundation", 19, 252, 4),
      tier("Intermediate", 45, 583, 8),
      tier("Advanced", 32, 254, 12),
      tier("Master", 28, 183, 10),
    ],
    totalCourses: 124,
    totalLessons: 1262,
    totalQuizzes: 34,
  },
  {
    slug: "vedic-numerology",
    title: "Vedic Numerology",
    description:
      "Master the science of numbers – Moolank, Bhagyank, Vedic grid, planetary yogas, Dasha cycles.",
    tiers: [
      tier("Foundation", 33, 453, 4),
      tier("Intermediate", 55, 215, 8),
      tier("Advanced", 40, 180, 10),
      tier("Master", 22, 120, 6),
    ],
    totalCourses: 150,
    totalLessons: 968,
    totalQuizzes: 28,
  },
  {
    slug: "introduction-to-vedic-astrology",
    title: "Introduction to Vedic Astrology",
    description:
      "Jyotish from the ground up – houses, signs, planets, aspects, and nakshatras.",
    tiers: [
      tier("Foundation", 10, 140, 3),
      tier("Intermediate", 12, 160, 4),
      tier("Advanced", 10, 120, 4),
      tier("Master", 8, 90, 3),
    ],
    totalCourses: 40,
    totalLessons: 510,
    totalQuizzes: 14,
  },
  {
    slug: "bazi-four-pillars",
    title: "BaZi - Four Pillars",
    description:
      "Read a birth moment as four stem-and-branch pillars. Chinese Four Pillars adapted to Vedic principles.",
    tiers: [
      tier("Foundation", 15, 192, 3),
      tier("Intermediate", 12, 140, 4),
      tier("Advanced", 10, 110, 3),
      tier("Master", 8, 80, 2),
    ],
    totalCourses: 45,
    totalLessons: 522,
    totalQuizzes: 12,
  },
  {
    slug: "karakas-the-significators",
    title: "Karakas - The Significators",
    description:
      "Which planets and houses stand for which parts of life, and how a chart is read through them.",
    tiers: [
      tier("Foundation", 2, 19, 1),
      tier("Intermediate", 3, 28, 1),
      tier("Advanced", 2, 22, 1),
      tier("Master", 2, 18, 1),
    ],
    totalCourses: 9,
    totalLessons: 87,
    totalQuizzes: 4,
  },
  {
    slug: "45-devtas",
    title: "45 Devtas",
    description:
      "One course for each of the forty-five Devtas of the Vastu Purusha Mandala.",
    tiers: [
      tier("Foundation", 15, 45, 2),
      tier("Intermediate", 15, 45, 2),
      tier("Advanced", 15, 45, 2),
      tier("Master", 0, 0, 0),
    ],
    totalCourses: 45,
    totalLessons: 135,
    totalQuizzes: 6,
  },
  {
    slug: "vedic-vaastu",
    title: "Vedic Vaastu",
    description:
      "Ancient wisdom for architecture, spaces, and harmony. Learn directional energies and built environment principles.",
    tiers: [
      tier("Foundation", 15, 180, 3),
      tier("Intermediate", 12, 140, 3),
      tier("Advanced", 10, 100, 2),
      tier("Master", 8, 80, 2),
    ],
    totalCourses: 45,
    totalLessons: 500,
    totalQuizzes: 10,
  },
  {
    slug: "vedic-palmistry",
    title: "Vedic Palmistry",
    description:
      "Divine hand analysis with Vedic principles. Learn lines, mounts, and hand shapes for life predictions.",
    tiers: [
      tier("Foundation", 12, 150, 3),
      tier("Intermediate", 10, 120, 3),
      tier("Advanced", 8, 90, 2),
      tier("Master", 6, 70, 2),
    ],
    totalCourses: 36,
    totalLessons: 430,
    totalQuizzes: 10,
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}

export function getTier(programSlug: string, tierSlug: string) {
  const program = getProgram(programSlug);
  if (!program) return null;
  const tier = program.tiers.find((t) => t.slug === tierSlug);
  if (!tier) return null;
  return { program, tier };
}

export function coursesForTier(programSlug: string, tierSlug: string) {
  const found = getTier(programSlug, tierSlug);
  if (!found) return [];
  const { program, tier } = found;
  const count = Math.max(tier.courses, 1);
  const lessonsPer = Math.max(1, Math.floor(tier.lessons / count));

  return Array.from({ length: count }, (_, i) => {
    const template = getCourseTemplate(
      programSlug,
      tierSlug,
      i,
      count,
      program.title,
      tier.name
    );
    const lessonCount = lessonsPer + (i < tier.lessons % count ? 1 : 0);
    return {
      slug: `course-${i + 1}`,
      title: template.title,
      lessons: lessonCount,
      description: template.description,
    };
  });
}

export function lessonsForCourse(
  programSlug: string,
  tierSlug: string,
  courseSlug: string
) {
  const found = getTier(programSlug, tierSlug);
  if (!found) return [];
  const { program, tier } = found;
  const courses = coursesForTier(programSlug, tierSlug);
  const courseIndex = courses.findIndex((c) => c.slug === courseSlug);
  if (courseIndex < 0) return [];
  const course = courses[courseIndex];

  const template = getCourseTemplate(
    programSlug,
    tierSlug,
    courseIndex,
    Math.max(tier.courses, 1),
    program.title,
    tier.name
  );
  const lessons = getLessonsForCourseTemplate(template, course.lessons);

  return lessons.map((lesson, i) => ({
    slug: `lesson-${i + 1}`,
    title: lesson.title,
    body: formatLessonBody(lesson),
  }));
}
