import Header from "./Header.tsx";
import { Footer } from "./Footer.tsx";

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
            }}>
            <Header />

            <main
                style={{
                    flex: 1,
                    width: "80%",
                    margin: "auto",
                    marginBottom: "2rem",
                }}>
                {children}
            </main>

            <Footer />
        </div>
    );
}
