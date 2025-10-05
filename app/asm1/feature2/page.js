// app/asm1/feature2/page.js
// Brief: Demonstrates conditional rendering using ToggleMessage.
import "../styles/asm1.css";
import Nav from "../components/nav";
import ToggleMessage from "../components/ToggleMessage";

export default function Feature2() {
    return (
        <main>
        <Nav title="ASM1" />
        <h1>Feature 2: Toggle (Conditional Rendering)</h1>

        {/* Props: defaultVisible + message */}
        <ToggleMessage defaultVisible={false} message="This is shown conditionally!" />
        </main>
    );
}
