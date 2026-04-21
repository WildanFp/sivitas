export function safeJsonParse<T>(value: string | null | undefined): T | null {
    if (!value) return null;
    try {
        return JSON.parse(value) as T;
    } catch {
        return null;
    }
}

function parseToDate(value: string | null | undefined): Date | null {
    if (!value) return null;
    const direct = new Date(value);
    if (!Number.isNaN(direct.getTime())) return direct;

    // Handles "YYYY-MM-DD HH:mm:ss" style
    const normalized = new Date(value.replace(" ", "T"));
    if (!Number.isNaN(normalized.getTime())) return normalized;

    return null;
}

export function formatDateId(value: string | null | undefined): string {
    const date = parseToDate(value);
    if (!date) return "-";
    return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export function formatDateTimeId(value: string | null | undefined): string {
    const date = parseToDate(value);
    if (!date) return "-";
    return date.toLocaleString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function getInitials(name: string | null | undefined): string {
    const trimmed = (name ?? "").trim();
    if (!trimmed) return "NA";
    return trimmed
        .split(/\s+/)
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

export function formatPhone(value: string | null | undefined): string {
    const raw = (value ?? "").trim();
    if (!raw) return "-";
    // keep it simple (avoid making assumptions about country formatting)
    return raw;
}

