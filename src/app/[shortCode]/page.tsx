import { redirect } from "next/navigation";
import { getUrl } from "../utils/redis-storage";

export default async function ShortCodePage({
  params,
}: {
  params: Promise<{ shortCode: string }>;
}) {
  const { shortCode } = await params;
  const originalUrl = await getUrl(shortCode);

  if (originalUrl) {
    redirect(originalUrl.trim());
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <main className="w-full max-w-md">
        <p className="text-center text-gray-400">Short link not found</p>
      </main>
    </div>
  );
}
