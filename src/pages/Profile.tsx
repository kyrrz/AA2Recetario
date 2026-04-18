import { useAuth } from "../contexts/AuthContext";
import Layout from "../components/Layout";
import { Navigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import { User } from "lucide-react";
import { useState } from "react";

export default function Me() {
    const { user, loadingSession, token, setUser } = useAuth();
    const [secret, setSecret] = useState("");
    const [error, setError] = useState("");

    const ADMIN_SECRET = "111";
    if (loadingSession) return <Layout>Loading...</Layout>;
    if (!user) return <Navigate to="/login" />;
    async function becomeAdmin() {
        if (secret !== ADMIN_SECRET) {
            setError("Incorrect password");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3001/users/${user.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        role: "admin",
                    }),
                },
            );

            if (!response.ok) {
                throw new Error("Failed to update role");
            }

            const updatedUser = await response.json();

            setUser(updatedUser);

            alert("You are now admin!");
            setError("");
            setSecret("");
        } catch (err) {
            console.error(err);
            setError("Could not upgrade to admin");
        }
    }
    return (
        <Layout>
            <div
                style={{
                    maxWidth: "48rem",
                    margin: "0 auto",
                    padding: "3rem 1rem",
                }}>
                <BackButton bb="Back to recipes" />

                {/* Header */}
                <div style={{ marginBottom: "2rem" }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                        }}>
                        <div
                            style={{
                                width: "3rem",
                                height: "3rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgba(255,140,66,0.1)",
                                borderRadius: "var(--radius)",
                            }}>
                            <User size={24} color="var(--primary)" />
                        </div>

                        <h1
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                            }}>
                            My Profile
                        </h1>
                    </div>

                    <p
                        style={{
                            color: "var(--muted-fg)",
                            marginTop: "0.5rem",
                        }}>
                        Manage your account information
                    </p>
                </div>

                {/* Profile Card */}
                <div
                    style={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius)",
                        padding: "1.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                    }}>
                    <div>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                fontSize: "0.875rem",
                            }}>
                            Username
                        </p>
                        <p style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                            {user.username}
                        </p>
                    </div>

                    <div>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                fontSize: "0.875rem",
                            }}>
                            Email
                        </p>
                        <p style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                            {user.email}
                        </p>
                    </div>

                    <div>
                        <p
                            style={{
                                color: "var(--muted-fg)",
                                fontSize: "0.875rem",
                            }}>
                            Role
                        </p>
                        <span
                            style={{
                                display: "inline-block",
                                padding: "0.25rem 0.75rem",
                                borderRadius: "9999px",
                                backgroundColor:
                                    user.role === "admin"
                                        ? "rgba(239,68,68,0.15)"
                                        : "rgba(82,183,136,0.15)",
                                color:
                                    user.role === "admin"
                                        ? "#ef4444"
                                        : "var(--primary)",
                                fontWeight: 600,
                                fontSize: "0.875rem",
                            }}>
                            {user.role}
                        </span>
                    </div>
                    {user.role !== "admin" && (
                        <div style={{ marginTop: "2rem" }}>
                            <p
                                style={{
                                    fontWeight: 600,
                                    marginBottom: "0.5rem",
                                }}>
                                Become Admin
                            </p>

                            <input
                                type="password"
                                value={secret}
                                onChange={(e) => setSecret(e.target.value)}
                                placeholder="Enter admin password"
                                style={{
                                    padding: "0.5rem",
                                    border: "1px solid var(--border)",
                                    borderRadius: "var(--radius)",
                                    width: "100%",
                                    marginBottom: "0.5rem",
                                }}
                            />

                            {error && (
                                <p
                                    style={{
                                        color: "red",
                                        fontSize: "0.875rem",
                                    }}>
                                    {error}
                                </p>
                            )}

                            <button
                                onClick={becomeAdmin}
                                style={{
                                    padding: "0.5rem 1rem",
                                    backgroundColor: "var(--primary)",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "var(--radius)",
                                    cursor: "pointer",
                                }}>
                                Upgrade to Admin
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
