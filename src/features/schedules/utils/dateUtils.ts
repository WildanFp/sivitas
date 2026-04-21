export function formatDateForApi(d: Date): string {
    return d.toISOString().split("T")[0]!;
}

export function getWeekRange(date: Date): { start: string; end: string } {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d);
    monday.setDate(diff);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    return {
        start: formatDateForApi(monday),
        end: formatDateForApi(sunday),
    };
}

export function getMonthRange(date: Date): { start: string; end: string } {
    const d = new Date(date);
    const start = new Date(d.getFullYear(), d.getMonth(), 1);
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return {
        start: formatDateForApi(start),
        end: formatDateForApi(end),
    };
}
