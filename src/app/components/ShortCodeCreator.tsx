"use client";

import { useState, FormEvent } from "react";
import { createShortCode } from "../actions/shortcodes";

import { Link as LinkIcon, AlertTriangle, Check, Loader2 } from "lucide-react";
import Link from "next/link";

type SuccessData = {
  originalUrl: string;
  shortCode: string;
};

const ShortCodeCreator = () => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [rateLimit, setRateLimit] = useState<{
    remaining: number;
    limit: number;
  } | null>(null);

  function handleUrlChange(newUrl: string) {
    setUrl(newUrl);
    // clear previous messages when user starts typing
    if (error) setError(null);
    if (successData) setSuccessData(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const urlValue = formData.get("url") as string;

    // reset state
    setError(null);
    setSuccessData(null);
    setIsLoading(true);

    const responseData = await createShortCode(urlValue);

    // update rate limit display
    if (responseData.rateLimitInfo) {
      setRateLimit({
        remaining: responseData.rateLimitInfo.remaining,
        limit: responseData.rateLimitInfo.limit,
      });
    }

    if (responseData.error) {
      setError(responseData.error);
      setIsLoading(false);
      return;
    }

    // success! clear the input
    setSuccessData(responseData);
    setUrl("");
    setIsLoading(false);
  }

  return (
    <section>
      <h1 className="text-2xl font-bold text-center mb-6">Create Short Link</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <LinkIcon
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            size={16}
          />
          <input
            type="url"
            name="url"
            value={url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="Paste URL here..."
            disabled={isLoading}
            className="w-full pl-9 py-3 pr-4 border border-gray-600 rounded-lg bg-gray-800 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-700 disabled:opacity-50"
          />
        </div>

        {error && (
          <div className="flex items-center space-x-2 bg-red-900/20 border border-red-700 p-3 rounded-lg text-red-300">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!url.trim() || isLoading}
          className="w-full py-3 px-4 bg-gray-100 text-gray-900 rounded-lg font-medium hover:bg-gray-200 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-green-700 flex items-center justify-center gap-2"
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

        {rateLimit && rateLimit.remaining === 0 && (
          <div className="flex items-center space-x-2 bg-red-900/20 border border-red-700 p-3 rounded-lg text-red-300">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span className="text-red-400">Rate limit reached</span>
          </div>
        )}

        {successData && (
          <div className="flex flex-col space-y-2 bg-green-900/20 border border-green-700 p-3 rounded-lg text-green-300">
            <div className="flex items-center space-x-2">
              <Check className="h-5 w-5 text-green-500" />
              <span className="font-semibold">Success!</span>
            </div>
            <div className="flex flex-col space-y-1">
              <div className="flex flex-wrap items-center gap-x-2 mb-4">
                <span className="font-semibold">Short URL:</span>
                <Link
                  href={`/${successData.shortCode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:underline"
                >
                  {successData.shortCode}
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-2">
                <span className="font-semibold text-gray-100">
                  Original URL:
                </span>
                <a
                  href={successData.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-200 hover:underline"
                >
                  {successData.originalUrl}
                </a>
              </div>
            </div>
          </div>
        )}
      </form>
    </section>
  );
};

export default ShortCodeCreator;

