// app/asm1/feature1/page.js
// Brief: Demonstrates state + event handling using the Counter component.
import "../styles/asm1.css";
import Nav from "../components/nav";
import Counter from "../components/counter";

export default function Feature1() {
    return (
        <main>
        <Nav title="ASM1" />
        <h1>Feature 1: Counter (State + Events)</h1>

        {/* Props: initialCount passed from page → component */}
        <Counter initialCount={0} />
        </main>
    );
}
