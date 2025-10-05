// app/layout.js
// Brief: Root layout that wraps all pages. Keep minimal for clarity.
export const metadata = { title: "ASM1 Demo" };

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        {/* No global CSS needed for the whole app; ASM1 route imports its own CSS */}
        <body>{children}</body>
        </html>
    );
}
