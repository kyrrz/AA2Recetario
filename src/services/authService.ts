export async function fetchWithAuth(url: string, options: RequestInit = {}) {
    const token = localStorage.getItem("auth_token");

    const res = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
        },
    });

    if (res.status === 401) {
        window.dispatchEvent(new Event("session-expired"));
        throw new Error("Session expired");
    }

    return res;
}
