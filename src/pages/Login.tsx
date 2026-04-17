import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginRequest, meRequest } from "../auth/authApi";
import { useAuth } from "../contexts/AuthContext";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { Mail } from "lucide-react";

export default function Login() {
    const navigate = useNavigate();
    const { setToken, setUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const token = await loginRequest({ email, password });

            setToken(token);

            const user = await meRequest(token);
            setUser(user);

            navigate("/me");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Login incorrecto");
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
                            <Mail size={24} color="var(--primary)" />
                        </div>

                        <h1
                            style={{
                                fontSize: "2rem",
                                fontWeight: "bold",
                                color: "var(--fg)",
                            }}>
                            Login
                        </h1>
                    </div>

                    <p
                        style={{
                            color: "var(--muted-fg)",
                            marginTop: "0.5rem",
                        }}>
                        Welcome back! Enter your credentials to continue.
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
                    onSubmit={handleLogin}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                    }}>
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

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "1rem",
                            borderRadius: "var(--radius)",
                            border: "none",
                            backgroundColor: loading
                                ? "var(--muted-fg)"
                                : "var(--primary)",
                            color: "white",
                            fontWeight: "bold",
                            cursor: loading ? "not-allowed" : "pointer",
                            transition: "0.2s",
                        }}>
                        {loading ? "Logging in..." : "Login"}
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
