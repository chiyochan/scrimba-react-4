import { useState } from "react";

export default function StateCounter() {
    const [count, setCount] = useState(0);

    function handleIncrease() {
        setCount(prevCount => prevCount + 1);
    }

    function handleDecrease() {
        setCount(prevCount => prevCount - 1);
    }
    return (
        <section className="state-counter">
            <h2>Counter: {count}</h2>
            <button onClick={handleIncrease}>Increase</button>
            <button onClick={handleDecrease}>Decrease</button>
        </section>
    )
}