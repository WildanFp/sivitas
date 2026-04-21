/**
 * Decodes a JWT token and returns the payload
 */
export function decodeJWT(token: string): Record<string, unknown> | null {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Error decoding JWT:', error);
        return null;
    }
}

/**
 * Gets the current user ID from the JWT token in localStorage
 */
export function getCurrentUserId(): number | null {
    if (typeof window === 'undefined') return null;

    const token = localStorage.getItem('token');
    if (!token) return null;

    const payload = decodeJWT(token);
    if (!payload) return null;

    const id = payload.id;
    if (typeof id === 'string') {
        return parseInt(id, 10);
    }
    if (typeof id === 'number') {
        return id;
    }

    return null;
}
