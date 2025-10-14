"use client";

import { useState } from "react";
import { Link } from "lucide-react";

export default function UrlForm() {
  const [url, setUrl] = useState("");

  return (
    <section>
      <h1 className="text-3xl font-bold text-center mb-8">Create Short Link</h1>

      <form className="space-y-4">
        <div className="relative">
          <Link
            className="absolute left-3 top-1/2 transform -translate-y-1/2"
            size={16}
          />
          <input
            type="text"
            name="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste URL here..."
            className="w-full pl-9 py-3 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={!url.trim()}
          className="w-full py-3 px-4 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg font-medium disabled:opacity-50"
        >
          Create Link
        </button>
      </form>
    </section>
  );
}

