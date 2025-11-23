import { useState } from "react";

export default function Main() {    
    const [ingredients, setIngredients] = useState(["tomato", "basil", "mozzarella"]);

    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const newIngredient = formData.get("ingredient");
        if (newIngredient) {
            setIngredients(prev => [...prev, newIngredient]);
        }
        event.target.reset();
    }

    return (
        <main>  
            <form className="add-ingredient-form" onSubmit={handleSubmit} >
                <input type="text" placeholder="e.g. oregano" aria-label="Add Ingredient" name="ingredient"/>
                <button type="submit">Add Ingredient</button>
            </form>

            <section className="ingredients-list">
                <h2>Ingredients:</h2>
                <ul>
                    {ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>
            </section>
        </main>
    )
}