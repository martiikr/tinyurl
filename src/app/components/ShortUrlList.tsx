import { getAllUrls } from "../utils/redis-storage";
import { AlertTriangle } from "lucide-react";

const ShortUrlList = async () => {
  let shortUrlList: Record<string, string> = {};
  let error: string | null = null;

  try {
    shortUrlList = await getAllUrls();
  } catch (err) {
    // if redis fails, show error instead of crashing
    error = (err as Error).message || "Failed to load URLs";
  }

  return (
    <section>
      {error ? (
        <div className="flex items-center space-x-2 bg-red-900/20 border border-red-700 p-3 rounded-lg text-red-300">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <span className="text-sm">{error}</span>
        </div>
      ) : Object.keys(shortUrlList).length === 0 ? (
        <div className="text-center p-4 bg-gray-800 border border-gray-700 rounded-lg">
          <p className="text-gray-400">No URL mappings found</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-600">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-800">
                <th className="border-b border-gray-600 p-3 text-left text-gray-100 font-semibold">
                  Short Code
                </th>
                <th className="border-b border-gray-600 p-3 text-left text-gray-100 font-semibold">
                  Original URL
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800">
              {Object.entries(shortUrlList).map(([shortCode, url]) => (
                <tr key={shortCode}>
                  <td className="border-b border-gray-700 p-3">
                    <a
                      href={`/${shortCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-400 hover:underline font-medium"
                    >
                      {shortCode}
                    </a>
                  </td>
                  <td className="border-b border-gray-700 p-3">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-50 hover:underline text-sm"
                    >
                      {url}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ShortUrlList;

