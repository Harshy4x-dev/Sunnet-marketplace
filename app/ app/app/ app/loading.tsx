
export default function Loading() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-4xl font-black">
        SUNNET<span className="text-[#f58220]">.</span>
      </h1>

      <div className="w-12 h-12 border-4 border-gray-200 border-t-[#159447] rounded-full animate-spin mt-6" />

      <p className="text-gray-500 text-sm mt-5">
        Getting everything ready for you...
      </p>
    </main>
  );
}
