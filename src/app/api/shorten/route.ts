import { NextRequest, NextResponse } from "next/server";
import { generateShortCode } from "../../utils/generateShortCode";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // validate URL format
    try {
      const parsedUrl = new URL(body.url);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        return NextResponse.json(
          { error: "Only HTTP and HTTPS protocols are allowed" },
          { status: 403 }
        );
      }
    } catch (error) {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 422 }
      );
    }

    const shortCode = generateShortCode(body.url);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const shortUrl = `${baseUrl}/${shortCode}`;

    return NextResponse.json({
      originalUrl: body.url,
      shortUrl,
      shortCode,
    });
  } catch (error) {
    console.error("error", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

