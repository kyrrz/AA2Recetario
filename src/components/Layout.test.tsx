import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Layout from "./Layout";

vi.mock("./Header", () => ({
    default: () => <header data-testid="header" />,
}));

vi.mock("./Footer", () => ({
    Footer: () => <footer data-testid="footer" />,
}));

function renderLayout(children: React.ReactNode = <p>Content</p>) {
    return render(
        <MemoryRouter>
            <Layout>{children}</Layout>
        </MemoryRouter>,
    );
}

describe("Layout", () => {
    afterEach(() => cleanup());

    it("renders the Header", () => {
        renderLayout();
        expect(screen.getByTestId("header")).toBeDefined();
    });

    it("renders the Footer", () => {
        renderLayout();
        expect(screen.getByTestId("footer")).toBeDefined();
    });

    it("renders children inside main", () => {
        renderLayout(<p>Hello world</p>);
        expect(screen.getByText("Hello world")).toBeDefined();
    });

    it("renders a main element wrapping the children", () => {
        renderLayout(<p>Main content</p>);
        const main = screen.getByRole("main");
        expect(main).toBeDefined();
        expect(main.textContent).toContain("Main content");
    });

    it("renders different children correctly", () => {
        renderLayout(<span>Different child</span>);
        expect(screen.getByText("Different child")).toBeDefined();
    });
});
