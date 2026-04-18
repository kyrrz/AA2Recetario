import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import {
    getRecipe,
    createRecipe,
    updateRecipe,
} from "../services/recipeService";

type Recipe = {
    id?: string;
    title: string;
    description: string;
    image: string;
    rating: number;
};

export default function AdminRecipeForm() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [recipe, setRecipe] = useState<Recipe>({
        title: "",
        description: "",
        image: "",
        rating: 0,
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isEdit) return;

        fetchRecipe();
    }, [id]);

    async function fetchRecipe() {
        try {
            const data = await getRecipe(id!);
            setRecipe(data);
        } catch (err) {
            console.error("Error fetching recipe:", err);
        }
    }
    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) {
        if (!recipe) return;

        const { name, value } = e.target;

        setRecipe({
            ...recipe,
            [name]: value,
        });
    }
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);

        try {
            if (isEdit) {
                await updateRecipe(id!, recipe, token!);
            } else {
                await createRecipe(recipe, token!);
            }

            navigate("/admin/recipes");
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Layout>
            <div
                style={{
                    maxWidth: "48rem",
                    margin: "auto",
                    padding: "2rem",
                }}>
                <BackButton bb="Back to recipes" />

                <h1>{isEdit ? "Edit Recipe" : "Create Recipe"}</h1>

                <form onSubmit={handleSubmit} style={formStyle}>
                    <input
                        name="title"
                        placeholder="Title"
                        value={recipe.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="description"
                        placeholder="Description"
                        value={recipe.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="image"
                        placeholder="Image URL"
                        value={recipe.image}
                        onChange={handleChange}
                    />

                    <input
                        name="rating"
                        type="number"
                        step="0.1"
                        placeholder="Rating"
                        value={recipe.rating}
                        onChange={handleChange}
                    />

                    <button type="submit">
                        {loading
                            ? "Saving..."
                            : isEdit
                              ? "Update Recipe"
                              : "Create Recipe"}
                    </button>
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
