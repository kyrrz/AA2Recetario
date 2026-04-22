import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import FavoriteButton from "../components/FavoriteButton";
import { AuthProvider } from "../contexts/AuthContext";
import { FavoritesProvider } from "../contexts/FavoriteContext";
import { MemoryRouter } from "react-router-dom";

export function TestWrapper({ children }: { children: React.ReactNode }) {
    return (
        <MemoryRouter>
            <AuthProvider>
                <FavoritesProvider>{children}</FavoritesProvider>
            </AuthProvider>
        </MemoryRouter>
    );
}

describe("FavoriteButton", () => {
    it("renders button", () => {
        render(
            <TestWrapper>
                <FavoriteButton recipeId="1" />
            </TestWrapper>,
        );

        expect(screen.getByRole("button")).toBeInTheDocument();
    });
});
