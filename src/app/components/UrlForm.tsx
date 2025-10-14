"use client";

import { useState, FormEvent } from "react";
import { Link, AlertTriangle, Check, Loader2 } from "lucide-react";

type SuccessData = {
  shortUrl: string;
  originalUrl: string;
  shortCode: string;
};

export default function UrlForm() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleUrlChange(newUrl: string) {
    setUrl(newUrl);
    if (error) setError(null);
    if (successData) setSuccessData(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const urlValue = formData.get("url") as string;

    setError(null);
    setSuccessData(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        body: JSON.stringify({ url: urlValue }),
        headers: { "Content-Type": "application/json" },
      });

      const responseData = await res.json();

      if (!res.ok) {
        setError(responseData.error || `HTTP error! status: ${res.status}`);
        return;
      }

      if (responseData.shortUrl && responseData.originalUrl && responseData.shortCode) {
        setSuccessData(responseData);
        setUrl("");
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-bold text-center mb-6">Create Short Link</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Link
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
            size={16}
          />
          <input
            type="url"
            name="url"
            value={url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="Paste URL here..."
            disabled={isLoading}
            className="w-full pl-9 py-3 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300 dark:focus:ring-green-700 disabled:opacity-50"
          />
        </div>

        {error && (
          <div className="flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 p-3 rounded-lg text-red-700 dark:text-red-300">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!url.trim() || isLoading}
          className="w-full py-3 px-4 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Creating...</span>
            </>
          ) : (
            "Create Link"
          )}
        </button>

        {successData && (
          <div className="flex flex-col space-y-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 p-3 rounded-lg text-green-700 dark:text-green-300">
            <div className="flex items-center space-x-2">
              <Check className="h-5 w-5 text-green-500" />
              <span className="font-semibold">Success!</span>
            </div>
            <div className="flex flex-col space-y-1 text-sm">
              <div>
                <span className="font-semibold">Short URL: </span>
                <a
                  href={`/${successData.shortCode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 dark:text-green-400 hover:underline"
                >
                  {successData.shortUrl}
                </a>
              </div>
              <div>
                <span className="font-semibold">Original: </span>
                <span className="break-all">{successData.originalUrl}</span>
              </div>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}

