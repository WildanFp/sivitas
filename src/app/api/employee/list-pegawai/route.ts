import { NextRequest, NextResponse } from "next/server";
import { SERVICE_PATHS } from "@/constants/services";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = searchParams.get("limit") || "10";
    const page = searchParams.get("page") || "1";

    const baseUrl = process.env.NEXT_PUBLIC_SERVICE_URL;
    const apiUrl = `${baseUrl}${SERVICE_PATHS.AKADEMIK}/pegawai/list-pegawai?limit=${limit}&page=${page}`;

    const response = await fetch(apiUrl, {
      headers: {
        accept: "application/json",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch data" },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("API Proxy Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
