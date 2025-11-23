import { useState } from 'react';

export default function MyFavoriteThings() {
    const [favoriteThings, setFavoriteThings] = useState([
        "Raindrops on roses",
        "Whiskers on kittens",
        "Bright copper kettles",
        "Warm woolen mittens",
        "Brown paper packages tied up with strings"
    ]);
    const [newThing, setNewThing] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (newThing.trim() !== "") {
            setFavoriteThings(prev => [...prev, newThing]);
            setNewThing("");
        }
    }

    return (
        <section className="my-favorite-things">
            <h2>My Favorite Things</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={newThing}
                    onChange={e => setNewThing(e.target.value)}
                    placeholder="Add a new favorite thing"
                    aria-label="Add favorite thing"
                />
                <button type="submit">Add</button>
            </form>
            <ul>
                {favoriteThings.map((thing, index) => (
                    <li key={index}>{thing}</li>
                ))}
            </ul>
        </section>
    )
}