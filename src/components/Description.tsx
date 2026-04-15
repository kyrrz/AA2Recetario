type props = {
    description: string;
};
export default function Description({ description }: props) {
    return (
        <p
            style={{
                fontSize: "1.125rem",
                color: "var(--muted-fg)",
                maxWidth: "42rem",
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "center",
                marginBottom: "2rem",
            }}>
            {description}
        </p>
    );
}
