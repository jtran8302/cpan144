"use client"; // Must be FIRST line.

import { useState } from "react";

/**
 * Brief: ToggleMessage demonstrates conditional rendering.
 * - State: 'visible'
 * - Event: button toggles 'visible'
 * - Props: 'defaultVisible' (initial state), 'message' (content)
 */
export default function ToggleMessage({
    defaultVisible = false,
    message = "Hello!",
    }) {
    const [visible, setVisible] = useState(defaultVisible);

    return (
        <div>
        <button onClick={() => setVisible(v => !v)}>
            {visible ? "Hide Message" : "Show Message"}
        </button>

        {/* Conditional rendering: only render message when 'visible' is true */}
        {visible && <p>{message}</p>}
        </div>
    );
}
