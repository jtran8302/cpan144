"use client"; // Must be FIRST line.

import { useState } from "react";

/**
 * Brief: Counter shows state updates in response to button clicks.
 * - State: 'count'
 * - Events: button clicks to increment/decrement/reset
 * - Props: 'initialCount' seed value from the page
 */
export default function Counter({ initialCount = 0 }) {
    const [count, setCount] = useState(initialCount);

    return (
        <div>
        <p>Count: {count}</p>

        {/* Events update local state */}
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
        <button onClick={() => setCount(c => c - 1)}>Decrement</button>
        <button onClick={() => setCount(initialCount)}>Reset</button>
        </div>
    );
}
