// app/asm1/page.js
// Brief: Main/overview page that proves routing works and keeps styling minimal.
import "./styles/asm1.css";           // CSS imported from a Server Component (allowed)
import Nav from "./components/nav";    // Nav is stateful + uses props

export default function Asm1Page() {
    return (
        <main>
        {/* Props: pass a title down to Nav */}
        <Nav title="ASM1" />

        <h1>Overview</h1>
        <p>Use the links to visit each feature page.</p>

        {/* Also show plain links on the page, so marker screenshots are easy */}
        <ul>
            <li><a href="/asm1/feature1">Feature 1: Counter</a></li>
            <li><a href="/asm1/feature2">Feature 2: Toggle</a></li>
        </ul>
        </main>
    );
}
