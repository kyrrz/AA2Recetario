import ActionButton from "./ActionButton";

export default function Navbar() {
    return (
        <nav style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <ActionButton action="Home" to="/" />
            <ActionButton action="Favorites" to="/favorites" />
            <ActionButton action="Subscribe" to="/subscribe" />
        </nav>
    );
}
