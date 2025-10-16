import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ShortCodeCreator from "./components/ShortCodeCreator";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-8 w-full">
      <div className="mb-8 text-center">
        <Link
          href="/shortcodes"
          className="inline-flex items-center gap-2 text-lg font-medium text-gray-100 hover:text-green-400 border-2 border-gray-600 hover:border-green-400 rounded-lg px-6 py-3"
        >
          All shortcodes
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
      <ShortCodeCreator />
    </div>
  );
}
