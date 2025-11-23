import { useState } from "react";

export default function GouingOut() {
    const [goingOut, setGoingOut] = useState(true);

    function toggleGoingOut() {
        setGoingOut(prevGoingOut => !prevGoingOut);
    }

    return (
        <section className="going-out">
            <h2>Are you going out tonight? {goingOut ? "Yes" : "No"}</h2>
            <button onClick={toggleGoingOut}>Toggle Going Out</button>
        </section>
    )
}