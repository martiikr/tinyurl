"use client";

import { useState } from "react";
import { Link } from "lucide-react";

export default function UrlForm() {
  const [url, setUrl] = useState("");

  return (
    <section>
      <h1 className="text-2xl font-bold text-center mb-6">Create Short Link</h1>

      <form className="space-y-4">
        <div className="relative">
          <Link
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
            size={16}
          />
          <input
            type="text"
            name="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste URL here..."
            className="w-full pl-9 py-3 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300 dark:focus:ring-green-700"
          />
        </div>

        <button
          type="submit"
          disabled={!url.trim()}
          className="w-full py-3 px-4 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Create Link
        </button>
      </form>
    </section>
  );
}

