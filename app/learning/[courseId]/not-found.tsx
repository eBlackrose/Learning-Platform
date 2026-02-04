import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">
          Course Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          We couldn't find the course you're looking for.
        </p>
        <Link
          href="/learning"
          className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Back to Learning
        </Link>
      </div>
    </div>
  );
}
