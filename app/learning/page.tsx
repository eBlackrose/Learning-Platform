import { courses, instructors, getCoursesByInstructor } from "@/lib/mockData";
import CourseFilter from "./CourseFilter";

export default function LearningPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-semibold text-gray-900 mb-3">
          Your Learning Journey
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Explore courses from our expert instructors designed to help you grow.
        </p>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Our Instructors
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {instructors.map((instructor) => {
              const instructorCourses = getCoursesByInstructor(instructor.id);
              return (
                <div
                  key={instructor.id}
                  className="flex items-start gap-3 p-4 rounded-lg bg-gray-50"
                >
                  <span className="text-3xl">{instructor.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 mb-1">
                      {instructor.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                      {instructor.bio}
                    </p>
                    <p className="text-xs text-gray-500">
                      {instructorCourses.length}{" "}
                      {instructorCourses.length === 1 ? "course" : "courses"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CourseFilter courses={courses} instructors={instructors} />
    </div>
  );
}
