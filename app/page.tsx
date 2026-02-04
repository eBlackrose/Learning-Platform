import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-semibold text-gray-900 mb-4">
          Welcome to Your Learning Platform
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Explore courses from expert instructors and continue your journey of growth and discovery.
        </p>
        <Link
          href="/learning"
          className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Browse Courses
        </Link>
      </div>
    </div>
  );
}
