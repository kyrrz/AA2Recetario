import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { Users, Shield, Database } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
    const navigate = useNavigate();
    return (
        <Layout>
            <div
                style={{
                    maxWidth: "64rem",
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
                                backgroundColor: "rgba(239,68,68,0.1)",
                                borderRadius: "var(--radius)",
                            }}>
                            <Shield size={24} color="#ef4444" />
                        </div>

                        <h1
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                            }}>
                            Admin Dashboard
                        </h1>
                    </div>

                    <p
                        style={{
                            color: "var(--muted-fg)",
                            marginTop: "0.5rem",
                        }}>
                        Manage users, system data and permissions
                    </p>
                </div>

                {/* Cards */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "1rem",
                    }}>
                    <div
                        style={cardStyle}
                        onClick={() => navigate("/admin/users")}>
                        <Users size={28} color="var(--primary)" />
                        <h3>Users</h3>
                        <p>Manage registered users</p>
                    </div>

                    <div
                        style={cardStyle}
                        onClick={() => navigate("/admin/recipes")}>
                        <Database size={28} color="var(--primary)" />
                        <h3>Recipes</h3>
                        <p>Manage recipes</p>
                    </div>

                    <div style={cardStyle}>
                        <Shield size={28} color="var(--primary)" />
                        <h3>Roles</h3>
                        <p>Permissions control</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    cursor: "pointer",
    transition: "0.2s",
};
