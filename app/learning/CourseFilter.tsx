"use client";

import { useState } from "react";
import Link from "next/link";
import { Course, Instructor, getInstructor } from "@/lib/mockData";

export default function CourseFilter({
  courses,
  instructors,
}: {
  courses: Course[];
  instructors: Instructor[];
}) {
  const [selectedInstructor, setSelectedInstructor] = useState<string>("All");

  const filterOptions = ["All", ...instructors.map((i) => i.id)];
  const filteredCourses =
    selectedInstructor === "All"
      ? courses
      : courses.filter((c) => c.instructorId === selectedInstructor);

  return (
    <>
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-3">Filter by instructor</p>
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => {
            const instructor =
              option === "All" ? null : instructors.find((i) => i.id === option);
            const label = option === "All" ? "All Courses" : instructor?.name;

            return (
              <button
                key={option}
                onClick={() => setSelectedInstructor(option)}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  selectedInstructor === option
                    ? "bg-gray-900 text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-gray-300"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">
            No courses found for this instructor.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredCourses.map((course) => {
            const instructor = getInstructor(course.instructorId);
            return (
              <Link
                key={course.id}
                href={`/learning/${course.id}`}
                className="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{course.thumbnail}</div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                      {course.title}
                    </h2>
                    <p className="text-sm text-gray-600 mb-3">
                      by {instructor?.name}
                    </p>
                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {course.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>{course.sections.length} sections</span>
                      <span>•</span>
                      <span>
                        {course.sections.reduce(
                          (acc, s) => acc + s.lessons.length,
                          0
                        )}{" "}
                        lessons
                      </span>
                      <span>•</span>
                      <span>{Math.floor(course.totalDuration / 60)}h</span>
                    </div>
                    {course.progress > 0 && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium text-gray-900">
                            {course.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gray-900 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
