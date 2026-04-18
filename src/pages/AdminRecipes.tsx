import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { getRecipes, deleteRecipe } from "../services/recipeService";

type Recipe = {
    id: string;
    title: string;
};

export default function AdminRecipes() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [recipes, setRecipes] = useState<Recipe[]>([]);

    useEffect(() => {
        fetchRecipes();
    }, []);

    async function fetchRecipes() {
        try {
            const data = await getRecipes();
            setRecipes(data);
        } catch (error) {
            console.error("Error fetching recipes:", error);
        }
    }

    async function handleDeleteRecipe(id: string) {
        try {
            await deleteRecipe(id, token!);
            fetchRecipes();
        } catch (error) {
            console.error("Error deleting recipe:", error);
        }
    }

    return (
        <Layout>
            <div style={{ maxWidth: "64rem", margin: "auto", padding: "2rem" }}>
                <BackButton bb="Back to dashboard" />
                <button onClick={() => navigate("/admin/recipes/new")}>
                    Create Recipe
                </button>

                <h1>Manage Recipes</h1>

                {recipes.map((recipe) => (
                    <div key={recipe.id} style={rowStyle}>
                        <span>{recipe.title}</span>
                        <button
                            onClick={() =>
                                navigate(`/admin/recipes/edit/${recipe.id}`)
                            }>
                            Edit
                        </button>

                        <button onClick={() => handleDeleteRecipe(recipe.id)}>
                            Delete
                        </button>
                    </div>
                ))}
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
};
