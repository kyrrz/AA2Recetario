export function Footer() {
    return (
        <footer
            style={{
                backgroundColor: "var(--card)",
                borderTop: "1px solid var(--border)",
            }}>
            <div
                style={{
                    maxWidth: "80rem",
                    marginLeft: "auto",
                    marginRight: "auto",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    paddingTop: "2rem",
                    paddingBottom: "2rem",
                    textAlign: "center",
                    fontSize: "0.875rem",
                    color: "var(--muted-fg)",
                }}>
                <p>© 2026 RecipeBox • Discover and share amazing recipes</p>
            </div>
        </footer>
    );
}
export default Footer;
