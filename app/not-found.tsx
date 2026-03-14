import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-river">খুঁজে পাওয়া যায়নি</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-950">
        এই হটস্পটের বিস্তারিত পাওয়া যাচ্ছে না।
      </h2>
      <p className="mt-3 max-w-lg text-slate-600">
        অনুরোধকৃত হটস্পটটি স্থানীয় মক ডেটাসেটে নেই।
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
      >
        হোমে ফিরে যান
      </Link>
    </div>
  );
}
