import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";


vi.mock("./ActionButton", () => ({
    default: ({ action, to }: { action: string; to: string }) => (
        <a href={to} data-testid={`action-${action.toLowerCase()}`}>
            {action}
        </a>
    ),
}));

vi.mock("./LogoutButton", () => ({
    default: ({ logout }: { logout: () => void }) => (
        <button onClick={logout} data-testid="logout-button">
            Logout
        </button>
    ),
}));

vi.mock("../hooks/useFavorites", () => ({
    useFavorites: () => ({
        clearFavorites: vi.fn(),
    }),
}));

const mockUseAuth = vi.fn();

vi.mock("../contexts/AuthContext", () => ({
    useAuth: () => mockUseAuth(),
}));


function renderNavbar() {
    return render(
        <MemoryRouter>
            <Navbar />
        </MemoryRouter>,
    );
}

describe("Navbar", () => {
    afterEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    describe("when user is not logged in", () => {
        beforeEach(() => {
            mockUseAuth.mockReturnValue({
                token: null,
                user: null,
                logout: vi.fn(),
            });
        });

        it("renders the Home link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-home")).toBeInTheDocument();
        });

        it("renders the Login link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-login")).toBeInTheDocument();
        });

        it("renders the Register link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-register")).toBeInTheDocument();
        });

        it("does not render Favorites", () => {
            renderNavbar();
            expect(screen.queryByTestId("action-favorites")).toBeNull();
        });

        it("does not render Logout", () => {
            renderNavbar();
            expect(screen.queryByTestId("logout-button")).toBeNull();
        });

        it("does not render the Admin link", () => {
            renderNavbar();
            expect(screen.queryByTestId("action-admin")).toBeNull();
        });
    });

    describe("when user is logged in as a regular user", () => {
        beforeEach(() => {
            mockUseAuth.mockReturnValue({
                token: "valid-token",
                user: { username: "ana", role: "user" },
                logout: vi.fn(),
            });
        });

        it("renders the Favorites link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-favorites")).toBeInTheDocument();
        });

        it("renders the Subscribe link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-subscribe")).toBeInTheDocument();
        });

        it("renders the username as a link to /me", () => {
            renderNavbar();
            expect(screen.getByTestId("action-ana")).toBeInTheDocument();
        });

        it("renders the Logout button", () => {
            renderNavbar();
            expect(screen.getByTestId("logout-button")).toBeInTheDocument();
        });

        it("does not render Login", () => {
            renderNavbar();
            expect(screen.queryByTestId("action-login")).toBeNull();
        });

        it("does not render the Admin link", () => {
            renderNavbar();
            expect(screen.queryByTestId("action-admin")).toBeNull();
        });
    });

    describe("when user is logged in as admin", () => {
        beforeEach(() => {
            mockUseAuth.mockReturnValue({
                token: "valid-token",
                user: { username: "admin_user", role: "admin" },
                logout: vi.fn(),
            });
        });

        it("renders the Admin link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-admin")).toBeInTheDocument();
        });

        it("also renders the Favorites link", () => {
            renderNavbar();
            expect(screen.getByTestId("action-favorites")).toBeInTheDocument();
        });
    });
});
