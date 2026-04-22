import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ActionButton from "./ActionButton";

function renderActionButton(
    action: string,
    to: string,
    initialPath: string = "/",
) {
    return render(
        <MemoryRouter initialEntries={[initialPath]}>
            <ActionButton action={action} to={to} />
        </MemoryRouter>,
    );
}



describe("ActionButton", () => {
    afterEach(() => {
        cleanup();
    });

    describe("rendering", () => {
        it("renders a link with the correct href", () => {
            renderActionButton("Home", "/");
            const link = screen.getByRole("link");
            expect(link.getAttribute("href")).toBe("/");
        });

        it("renders the action text hidden for accessibility", () => {
            renderActionButton("Home", "/");
            expect(screen.getByText("Home")).toBeDefined();
        });

        it("renders an icon when action is Home", () => {
            const { container } = renderActionButton("Home", "/");
            expect(container.querySelector("svg")).not.toBeNull();
        });

        it("renders an icon when action is Favorites", () => {
            const { container } = renderActionButton("Favorites", "/favorites");
            expect(container.querySelector("svg")).not.toBeNull();
        });

        it("renders an icon when action is Subscribe", () => {
            const { container } = renderActionButton("Subscribe", "/subscribe");
            expect(container.querySelector("svg")).not.toBeNull();
        });

        it("renders an icon when action is Admin", () => {
            const { container } = renderActionButton("Admin", "/admin");
            expect(container.querySelector("svg")).not.toBeNull();
        });

        it("renders no icon when action is unknown", () => {
            const { container } = renderActionButton("Unknown", "/unknown");
            expect(container.querySelector("svg")).toBeNull();
        });
    });


    describe("navigation", () => {
        it("links to / for Home", () => {
            renderActionButton("Home", "/");
            expect(screen.getByRole("link").getAttribute("href")).toBe("/");
        });

        it("links to /favorites for Favorites", () => {
            renderActionButton("Favorites", "/favorites");
            expect(screen.getByRole("link").getAttribute("href")).toBe(
                "/favorites",
            );
        });

        it("links to /subscribe for Subscribe", () => {
            renderActionButton("Subscribe", "/subscribe");
            expect(screen.getByRole("link").getAttribute("href")).toBe(
                "/subscribe",
            );
        });

        it("links to /admin for Admin", () => {
            renderActionButton("Admin", "/admin");
            expect(screen.getByRole("link").getAttribute("href")).toBe(
                "/admin",
            );
        });
    });

    describe("active state", () => {
        it("applies active background when current path matches the link", () => {
            renderActionButton("Favorites", "/favorites", "/favorites");
            const style = screen.getByRole("link").getAttribute("style") ?? "";
            expect(style).toContain("white");
        });

        it("applies inactive background when current path does not match", () => {
            renderActionButton("Favorites", "/favorites", "/");
            const style = screen.getByRole("link").getAttribute("style") ?? "";
            expect(style).not.toContain("color: white");
        });
    });


    describe("accessibility", () => {
        it("renders as a link element", () => {
            renderActionButton("Home", "/");
            expect(screen.getByRole("link")).toBeDefined();
        });

        it("renders a hidden span with the action label", () => {
            renderActionButton("Subscribe", "/subscribe");
            const span = screen.getByText("Subscribe");
            expect(span.tagName.toLowerCase()).toBe("span");
        });
    });
});
