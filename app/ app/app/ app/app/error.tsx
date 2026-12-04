
"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      <h1 className="text-4xl font-black">
        SUNNET<span className="text-[#f58220]">.</span>
      </h1>

      <h2 className="text-2xl font-bold mt-8">
        Something went wrong
      </h2>

      <p className="text-gray-500 mt-3">
        Please try again. We're working to get things back to normal.
      </p>

      <button
        onClick={() => reset()}
        className="mt-7 bg-[#159447] text-white px-7 py-3 rounded-xl font-bold"
      >
        Try Again
      </button>
    </main>
  );
}
