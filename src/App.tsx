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

import { AuthProvider } from "./contexts/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import RequireRole from "./auth/RequireRole";
import AdminRecipes from "./pages/AdminRecipes";
import AdminUsers from "./pages/AdminUsers";
import AdminRecipeForm from "./pages/AdminRecipeForm";
import AdminUserEdit from "./pages/AdminUserEdit";
import { FavoritesProvider } from "./contexts/FavoriteContext";

function App() {
    return (
        <AuthProvider>
            <FavoritesProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/recipe/:id" element={<RecipeDetail />} />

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
                        <Route
                            path="/admin/users"
                            element={
                                <RequireRole allowedRoles={["admin"]}>
                                    <AdminUsers />
                                </RequireRole>
                            }
                        />
                        <Route
                            path="/admin/recipes"
                            element={
                                <RequireRole allowedRoles={["admin"]}>
                                    <AdminRecipes />
                                </RequireRole>
                            }
                        />
                        <Route
                            path="/admin/recipes/new"
                            element={
                                <RequireRole allowedRoles={["admin"]}>
                                    <AdminRecipeForm />
                                </RequireRole>
                            }
                        />
                        <Route
                            path="/admin/recipes/edit/:id"
                            element={
                                <RequireRole allowedRoles={["admin"]}>
                                    <AdminRecipeForm />
                                </RequireRole>
                            }
                        />
                        <Route
                            path="/admin/users/edit/:id"
                            element={
                                <RequireRole allowedRoles={["admin"]}>
                                    <AdminUserEdit />
                                </RequireRole>
                            }
                        />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </BrowserRouter>
            </FavoritesProvider>
        </AuthProvider>
    );
}

export default App;
