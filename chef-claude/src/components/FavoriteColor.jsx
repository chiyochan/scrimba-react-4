import { useState } from "react"

export default function FavoriteColor() {

    const [color, setColor] = useState("Violet");

    return (
        <section className="favorite-color">
            <h2>What's Your Favorite Color? Is it {color}</h2>
            <button onClick={() => setColor("Blue")}>Blue</button>
            <button onClick={() => setColor("Green")}>Green</button>
            <button onClick={() => setColor("Red")}>Red</button>
            <button onClick={() => setColor("Yellow")}>Yellow</button>
            <button onClick={() => setColor("Violet")}>Violet</button>
        </section>
    )
}