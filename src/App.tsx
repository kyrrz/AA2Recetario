import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/HomePage";
import RecipeDetail from "./pages/RecipeDetail";
import Favorites from "./pages/Favorites";
import Subscribe from "./pages/Subscribe";
import NotFound from "./pages/NotFound";
import { FavoritesProvider } from "./contexts/FavoritesContext";
import { ThemeProvider } from "./contexts/ThemeContext";

function App() {
    return (
        <>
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
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </BrowserRouter>
                </FavoritesProvider>
            </ThemeProvider>
        </>
    );
}
export default App;
