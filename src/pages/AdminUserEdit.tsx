import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { getUserById, updateUser } from "../services/userService";

type User = {
    id: string;
    username: string;
    email: string;
    role: string;
};

export default function AdminUserEdit() {
    const { token } = useAuth();
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        fetchUser();
    }, []);

    async function fetchUser() {
        try {
            const res = await getUserById(id!, token!);
            setUser(res);
        } catch (err) {
            console.error("Error fetching user:", err);
        }
    }

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) {
        if (!user) return;

        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value,
        });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            await updateUser(
                id!,
                {
                    username: user?.username,
                    email: user?.email,
                    role: user?.role,
                },
                token!,
            );
            alert("User updated successfully");

            navigate("/admin/users");
        } catch (err) {
            console.error("Error updating user:", err);
        }
    }

    if (!user) return <p>Loading...</p>;

    return (
        <Layout>
            <div
                style={{
                    maxWidth: "48rem",
                    margin: "auto",
                    padding: "2rem",
                }}>
                <BackButton bb="Back to users" />

                <h1>Edit User</h1>

                <form onSubmit={handleSubmit} style={formStyle}>
                    <input
                        name="username"
                        value={user.username}
                        onChange={handleChange}
                    />

                    <input
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                    />

                    <select
                        name="role"
                        value={user.role}
                        onChange={handleChange}>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>

                    <button type="submit">Update User</button>
                </form>
            </div>
        </Layout>
    );
}

const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
};
