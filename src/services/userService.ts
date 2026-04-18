const API_URL = "http://localhost:3001";

export async function getAllUsers(token: string) {
    const res = await fetch(`${API_URL}/users`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok) {
        throw new Error("Failed to fetch users");
    }
    return res.json();
}

export async function getUserById(id: string, token: string) {
    const res = await fetch(`${API_URL}/users/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok) {
        throw new Error("User not found");
    }
    return res.json();
}

export async function updateUser(id: string, data: any, token: string) {
    const res = await fetch(`${API_URL}/users/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        throw new Error("Failed updating user");
    }
    return res.json();
}

export async function changeUserRole(id: string, role: string, token: string) {
    return updateUser(id, { role }, token);
}
