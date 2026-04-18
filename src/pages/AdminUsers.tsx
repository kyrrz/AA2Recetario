import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

type User = {
    id: string;
    username: string;
    email: string;
    role: string;
};

export default function AdminUsers() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        try {
            const res = await fetch("http://localhost:3001/users", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();
            setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    async function changeRole(id: string, role: string) {
        try {
            await fetch(`http://localhost:3001/users/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ role }),
            });

            fetchUsers();
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <Layout>
            <div style={{ maxWidth: "64rem", margin: "auto", padding: "2rem" }}>
                <BackButton bb="Back to dashboard" />

                <h1>Manage Users</h1>

                {loading ? (
                    <p>Loading...</p>
                ) : (
                    users.map((user) => (
                        <div key={user.id} style={rowStyle}>
                            <div>
                                <b>{user.username}</b>
                                <p>{user.email}</p>
                            </div>
                            <button
                                onClick={() =>
                                    navigate(`/admin/users/edit/${user.id}`)
                                }>
                                Edit
                            </button>
                            <select
                                value={user.role}
                                onChange={(e) =>
                                    changeRole(user.id, e.target.value)
                                }>
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    ))
                )}
            </div>
        </Layout>
    );
}

const rowStyle: React.CSSProperties = {
    border: "1px solid var(--border)",
    padding: "1rem",
    borderRadius: "var(--radius)",
    marginBottom: "0.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
};
