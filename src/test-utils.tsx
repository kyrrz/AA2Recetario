import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { FavoritesProvider } from "./contexts/FavoriteContext";

export function renderWithProviders(ui: React.ReactElement) {
    return render(
        <MemoryRouter>
            <AuthProvider>
                <FavoritesProvider>{ui}</FavoritesProvider>
            </AuthProvider>
        </MemoryRouter>,
    );
}
