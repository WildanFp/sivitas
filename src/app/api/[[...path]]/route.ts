import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_SERVICE_URL;

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ path?: string[] }> }
) {
    return proxyRequest(request, params, "GET");
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ path?: string[] }> }
) {
    return proxyRequest(request, params, "POST");
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ path?: string[] }> }
) {
    return proxyRequest(request, params, "PUT");
}

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ path?: string[] }> }
) {
    return proxyRequest(request, params, "PATCH");
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ path?: string[] }> }
) {
    return proxyRequest(request, params, "DELETE");
}

async function proxyRequest(
    request: NextRequest,
    params: Promise<{ path?: string[] }>,
    method: string
) {
    if (!BACKEND_URL) {
        return NextResponse.json(
            { error: "Backend URL not configured" },
            { status: 500 }
        );
    }

    const { path } = await params;
    const pathStr = path?.join("/") ?? "";
    const searchParams = request.nextUrl.searchParams.toString();
    const url = `${BACKEND_URL}/${pathStr}${searchParams ? `?${searchParams}` : ""}`;

    const contentType = request.headers.get("content-type") ?? "";
    const isMultipart = contentType.includes("multipart/form-data");

    const headers: Record<string, string> = {
        accept: "application/json",
    };

    if (isMultipart) {
        headers["Content-Type"] = contentType;
    } else {
        headers["Content-Type"] = "application/json";
    }

    const authHeader = request.headers.get("authorization");
    if (authHeader) {
        headers["Authorization"] = authHeader;
    }

    let body: string | ArrayBuffer | undefined;
    if (method !== "GET") {
        try {
            if (isMultipart) {
                body = await request.arrayBuffer();
            } else {
                body = await request.text();
            }
        } catch {
            // No body
        }
    }

    try {
        const response = await fetch(url, {
            method,
            headers,
            body: body || undefined,
        });

        const data = await response.json().catch(() => ({}));
        return NextResponse.json(data, { status: response.status });
    } catch (error) {
        console.error("API Proxy Error:", error);
        return NextResponse.json(
            { error: "Failed to reach backend service" },
            { status: 502 }
        );
    }
}
