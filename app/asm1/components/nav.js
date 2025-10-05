"use client"; // Must be FIRST line: this component uses hooks, so it's a Client Component.

import { useState } from "react";
import Link from "next/link";

/**
 * Brief: Simple nav with a toggle (state + event) and visible use of a 'title' prop.
 * - State: 'open' controls whether links are shown.
 * - Event: button click toggles the menu.
 * - Props: 'title' shown in the UI.
 * - Routing: "Home" goes to /asm1 (your overall page).
 */
export default function Nav({ title = "ASM1" }) {
    const [open, setOpen] = useState(false);

    return (
        <nav>
        <strong>{title}</strong>

        {/* Event handler toggles local state */}
        <button onClick={() => setOpen(o => !o)}>
            {open ? "Hide Links" : "Show Links"}
        </button>

        {/* Conditional rendering: links only show when 'open' is true */}
        {open && (
            <span className="links">
            <Link href="/asm1">Home</Link> |{" "}
            <Link href="/asm1/feature1">Feature 1</Link> |{" "}
            <Link href="/asm1/feature2">Feature 2</Link>
            </span>
        )}
        </nav>
    );
}
