
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      <h1 className="text-8xl font-black text-[#f58220]">404</h1>
      <h2 className="text-2xl font-bold mt-4">Page Not Found</h2>
      <p className="text-gray-500 mt-3">
        Sorry, the page you are looking for doesn't exist.
      </p>
      <Link
        href="/"
        className="mt-7 bg-[#159447] text-white px-7 py-3 rounded-xl font-bold"
      >
        Back to SUNNET
      </Link>
    </main>
  );
}
