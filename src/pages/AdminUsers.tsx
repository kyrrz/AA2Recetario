import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { getAllUsers, changeUserRole } from "../services/userService";
import { useReducer } from "react";

type User = {
    id: string;
    username: string;
    email: string;
    role: string;
};
type State = {
    users: User[];
    loading: boolean;
    error: string;

    search: string;
    roleFilter: string;
    sortAsc: boolean;
};

const initialState: State = {
    users: [],
    loading: true,
    error: "",

    search: "",
    roleFilter: "all",
    sortAsc: true,
};

type Action =
    | { type: "FETCH_START" }
    | { type: "FETCH_SUCCESS"; payload: User[] }
    | { type: "FETCH_ERROR"; payload: string }
    | { type: "SET_SEARCH"; payload: string }
    | { type: "SET_ROLE_FILTER"; payload: string }
    | { type: "TOGGLE_SORT" };

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, loading: true, error: "" };
        case "FETCH_SUCCESS":
            return { ...state, loading: false, users: action.payload };
        case "FETCH_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "SET_SEARCH":
            return { ...state, search: action.payload };
        case "SET_ROLE_FILTER":
            return { ...state, roleFilter: action.payload };
        case "TOGGLE_SORT":
            return { ...state, sortAsc: !state.sortAsc };
        default:
            return state;
    }
}

export default function AdminUsers() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        dispatch({
            type: "FETCH_START",
        });

        try {
            const data = await getAllUsers(token!);

            dispatch({
                type: "FETCH_SUCCESS",
                payload: data,
            });
        } catch (err) {
            dispatch({
                type: "FETCH_ERROR",
                payload: "Error loading users",
            });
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
    const filteredUsers = state.users
        .filter((user) =>
            user.username.toLowerCase().includes(state.search.toLowerCase()),
        )
        .filter((user) =>
            state.roleFilter === "all" ? true : user.role === state.roleFilter,
        );

    const sortedUsers = [...filteredUsers].sort((a, b) => {
        if (state.sortAsc) {
            return a.username.localeCompare(b.username);
        }

        return b.username.localeCompare(a.username);
    });
    const totalUsers = state.users.length;

    const adminCount = state.users.filter((u) => u.role === "admin").length;
    const normalUsers = state.users.filter((u) => u.role === "user").length;
    return (
        <Layout>
            <div style={{ maxWidth: "64rem", margin: "auto", padding: "2rem" }}>
                <BackButton bb="Back to dashboard" />

                <h1>Manage Users</h1>

                <div
                    style={{
                        display: "flex",
                        gap: "1rem",
                        marginBottom: "2rem",
                    }}>
                    <div style={summaryCard}>
                        <b>Total Users</b>
                        <p>{totalUsers}</p>
                    </div>

                    <div style={summaryCard}>
                        <b>Admins</b>
                        <p>{adminCount}</p>
                    </div>

                    <div style={summaryCard}>
                        <b>Normal Users</b>
                        <p>{normalUsers}</p>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "1rem",
                        marginBottom: "1.5rem",
                        flexWrap: "wrap",
                    }}>
                    <input
                        type="text"
                        placeholder="Search by username..."
                        value={state.search}
                        onChange={(e) =>
                            dispatch({
                                type: "SET_SEARCH",
                                payload: e.target.value,
                            })
                        }
                        style={inputStyle}
                    />

                    <select
                        value={state.roleFilter}
                        onChange={(e) =>
                            dispatch({
                                type: "SET_ROLE_FILTER",
                                payload: e.target.value,
                            })
                        }
                        style={inputStyle}>
                        <option value="all">All Roles</option>

                        <option value="user">Users</option>

                        <option value="admin">Admins</option>
                    </select>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "TOGGLE_SORT",
                            })
                        }
                        style={buttonStyle}>
                        Sort Username
                        {state.sortAsc ? " ↑" : " ↓"}
                    </button>
                </div>

                {state.loading && <p>Loading users...</p>}

                {state.error && <p style={{ color: "red" }}>{state.error}</p>}

                {!state.loading && sortedUsers.length === 0 && (
                    <p>No users found</p>
                )}

                {!state.loading && sortedUsers.length > 0 && (
                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                        }}>
                        <thead>
                            <tr
                                style={{
                                    borderBottom: "2px solid var(--border)",
                                    textAlign: "left",
                                }}>
                                <th style={thStyle}>Username</th>

                                <th style={thStyle}>Email</th>

                                <th style={thStyle}>Role</th>

                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {sortedUsers.map((user) => (
                                <tr key={user.id} style={rowStyle}>
                                    <td style={tdStyle}>{user.username}</td>

                                    <td style={tdStyle}>{user.email}</td>

                                    <td style={tdStyle}>
                                        <select
                                            value={user.role}
                                            onChange={(e) =>
                                                changeRole(
                                                    user.id,
                                                    e.target.value,
                                                )
                                            }
                                            style={inputStyle}>
                                            <option value="user">User</option>

                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>

                                    <td style={tdStyle}>
                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/admin/users/edit/${user.id}`,
                                                )
                                            }
                                            style={buttonStyle}>
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    );
}
const summaryCard: React.CSSProperties = {
    flex: 1,
    padding: "1rem",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    backgroundColor: "var(--card)",
};

const inputStyle: React.CSSProperties = {
    padding: "0.5rem",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
};

const buttonStyle: React.CSSProperties = {
    padding: "0.5rem 1rem",
    borderRadius: "var(--radius)",
    border: "none",
    backgroundColor: "var(--primary)",
    color: "white",
    cursor: "pointer",
};

const thStyle: React.CSSProperties = {
    padding: "0.75rem",
};

const tdStyle: React.CSSProperties = {
    padding: "0.75rem",
};

const rowStyle: React.CSSProperties = {
    borderBottom: "1px solid var(--border)",
};
