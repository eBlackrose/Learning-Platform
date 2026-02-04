import Link from "next/link";
import { courses, getInstructor } from "@/lib/mockData";
import { notFound } from "next/navigation";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    notFound();
  }

  const instructor = getInstructor(course.instructorId);
  const totalLessons = course.sections.reduce(
    (acc, s) => acc + s.lessons.length,
    0
  );
  const completedLessons = course.sections.reduce(
    (acc, s) => acc + s.lessons.filter((l) => l.completed).length,
    0
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link
        href="/learning"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Learning
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="text-5xl">{course.thumbnail}</div>
          <div className="flex-1">
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">
              {course.title}
            </h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{instructor?.avatar}</span>
              <div>
                <p className="text-lg text-gray-900">
                  with {instructor?.name}
                </p>
                <p className="text-sm text-gray-600">{instructor?.bio}</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">{course.description}</p>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <span className="px-3 py-1 bg-gray-100 rounded-full">
                {course.level}
              </span>
              <span>•</span>
              <span>{course.sections.length} sections</span>
              <span>•</span>
              <span>{totalLessons} lessons</span>
              <span>•</span>
              <span>{Math.floor(course.totalDuration / 60)}h total</span>
            </div>
          </div>
        </div>

        {course.progress > 0 && (
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600">
                {completedLessons} of {totalLessons} lessons completed
              </span>
              <span className="font-medium text-gray-900">
                {course.progress}%
              </span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gray-900 rounded-full transition-all"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {course.sections.map((section, sectionIndex) => (
          <div
            key={section.id}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Section {sectionIndex + 1}: {section.title}
            </h2>
            <div className="space-y-3">
              {section.lessons.map((lesson, lessonIndex) => {
                const isFirstIncomplete =
                  !lesson.completed &&
                  course.sections
                    .slice(0, sectionIndex)
                    .every((s) => s.lessons.every((l) => l.completed)) &&
                  section.lessons
                    .slice(0, lessonIndex)
                    .every((l) => l.completed);

                return (
                  <div
                    key={lesson.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border ${
                      lesson.completed
                        ? "bg-gray-50 border-gray-200"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        lesson.completed
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {lesson.completed ? (
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        <span className="text-sm font-medium">
                          {sectionIndex * 10 + lessonIndex + 1}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3
                          className={`font-medium ${
                            lesson.completed
                              ? "text-gray-600"
                              : "text-gray-900"
                          }`}
                        >
                          {lesson.title}
                        </h3>
                        {isFirstIncomplete && (
                          <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">
                            Start here
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span className="capitalize">{lesson.type}</span>
                        <span>•</span>
                        <span>{lesson.duration} min</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
