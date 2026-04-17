import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/HomePage";
import RecipeDetail from "./pages/RecipeDetail";
import Favorites from "./pages/Favorites";
import Subscribe from "./pages/Subscribe";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

import { FavoritesProvider } from "./contexts/FavoritesContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import RequireRole from "./auth/RequireRole";

function App() {
    return (
        <AuthProvider>
            <ThemeProvider>
                <FavoritesProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route
                                path="/recipe/:id"
                                element={<RecipeDetail />}
                            />

                            <Route path="/favorites" element={<Favorites />} />
                            <Route path="/subscribe" element={<Subscribe />} />
                            <Route path="/register" element={<Register />} />

                            <Route path="/login" element={<Login />} />
                            <Route
                                path="/favorites"
                                element={
                                    <RequireAuth>
                                        <Favorites />
                                    </RequireAuth>
                                }
                            />

                            <Route
                                path="/me"
                                element={
                                    <RequireAuth>
                                        <Profile />
                                    </RequireAuth>
                                }
                            />
                            <Route
                                path="/admin"
                                element={
                                    <RequireRole allowedRoles={["admin"]}>
                                        <AdminDashboard />
                                    </RequireRole>
                                }
                            />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </BrowserRouter>
                </FavoritesProvider>
            </ThemeProvider>
        </AuthProvider>
    );
}

export default App;
