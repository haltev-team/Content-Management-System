"use client";

import { useState } from "react";

export default function AndroidBootcampPage() {
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  const courses = [
    {
      id: 1,
      title: "Kotlin Basics",
      description: "Learn Kotlin fundamentals for Android development",
      duration: "4 weeks",
    },
    {
      id: 2,
      title: "Android UI Design",
      description: "Master layouts, fragments, and Material Design",
      duration: "6 weeks",
    },
    {
      id: 3,
      title: "REST APIs & Networking",
      description: "Work with HTTP requests and data integration",
      duration: "5 weeks",
    },
    {
      id: 4,
      title: "Database & Storage",
      description: "Learn Room database and SharedPreferences",
      duration: "4 weeks",
    },
  ];

  const toggleEnroll = (courseId: string) => {
    setEnrolledCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId],
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Android Development Bootcamp
          </h1>
          <p className="text-xl text-gray-600">
            Master Android development with Kotlin and modern practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {course.title}
              </h2>
              <p className="text-gray-600 mb-4">{course.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-blue-600">
                  {course.duration}
                </span>
                <button
                  onClick={() => toggleEnroll(course.id.toString())}
                  className={`px-4 py-2 rounded font-medium transition-colors ${
                    enrolledCourses.includes(course.id.toString())
                      ? "bg-green-500 text-white"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  {enrolledCourses.includes(course.id.toString())
                    ? "Enrolled"
                    : "Enroll"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
