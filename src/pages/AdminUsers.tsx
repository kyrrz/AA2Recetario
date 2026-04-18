import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { getAllUsers, changeUserRole } from "../services/userService";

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
            const res = await getAllUsers(token!);
            setUsers(res);
        } catch (err) {
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    }

    async function changeRole(id: string, role: string) {
        try {
            await changeUserRole(id, role, token!);
            fetchUsers();
        } catch (err) {
            console.error("Error changing user role:", err);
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
