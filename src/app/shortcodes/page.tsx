import { Suspense } from "react";
import ShortUrlList from "../components/ShortUrlList";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const ShortCodes = () => {
  return (
    <section className="p-8">
      <div className="mb-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-medium text-gray-100 hover:text-green-400 border-2 border-gray-600 hover:border-green-400 rounded-lg pl-3 py-3 pr-6"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Home
        </Link>
      </div>
      <h1 className="text-2xl font-bold text-center mb-6">
        All Short Codes
      </h1>
      <Suspense fallback={<p className="text-center">Loading...</p>}>
        <ShortUrlList />
      </Suspense>
    </section>
  );
};

export default ShortCodes;

