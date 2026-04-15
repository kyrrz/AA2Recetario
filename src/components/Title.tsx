type props = {
    title: string;
};

export default function Title({ title }: props) {
    return (
        <h1
            style={{
                fontSize: "2.25rem",
                fontWeight: "bold",
                color: "var(--fg)",
                marginBottom: "1rem",
                textAlign: "center",
            }}>
            {title}
        </h1>
    );
}
