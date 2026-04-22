import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { registerRequest } from "../auth/authApi";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { UserPlus } from "lucide-react";

export default function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            await registerRequest({ email, username, password });

            navigate("/login");
            alert("Registration successful! Please log in.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al registrar");
        } finally {
            setLoading(false);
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
                            <UserPlus size={24} color="var(--primary)" />
                        </div>

                        <h1
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                            }}>
                            Register
                        </h1>
                    </div>

                    <p
                        style={{
                            color: "var(--muted-fg)",
                            marginTop: "0.5rem",
                        }}>
                        Create your account to save favorites and more.
                    </p>
                </div>

                {error && (
                    <div
                        style={{
                            backgroundColor: "rgba(239,68,68,0.1)",
                            border: "1px solid #ef4444",
                            padding: "1rem",
                            borderRadius: "var(--radius)",
                            marginBottom: "1.5rem",
                            color: "#ef4444",
                            fontWeight: 500,
                        }}>
                        {error}
                    </div>
                )}

                <form
                    onSubmit={handleRegister}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                    }}>
                    <input
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        style={inputStyle}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={inputStyle}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={inputStyle}
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        style={inputStyle}
                    />

                    <button
                        type="submit"
                        disabled={
                            loading ||
                            !email ||
                            !username ||
                            !password ||
                            password !== confirmPassword
                        }
                        style={{
                            padding: "1rem",
                            borderRadius: "var(--radius)",
                            border: "none",
                            backgroundColor:
                                loading || !email || !username || !password
                                    ? "var(--muted-fg)"
                                    : "var(--primary)",
                            color: "white",
                            fontWeight: "bold",
                            cursor:
                                loading || !email || !username || !password
                                    ? "not-allowed"
                                    : "pointer",
                            transition: "0.2s",
                        }}>
                        {loading ? "Creating account..." : "Register"}
                    </button>
                </form>
            </div>
        </Layout>
    );
}

const inputStyle: React.CSSProperties = {
    padding: "0.75rem",
    borderRadius: "var(--radius)",
    border: "1px solid var(--border)",
    backgroundColor: "var(--card)",
    color: "var(--fg)",
    fontSize: "1rem",
};
