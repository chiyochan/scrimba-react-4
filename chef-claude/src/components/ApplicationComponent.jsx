import { useState } from "react";

export default function ApplicationComponent({ onAdd }) {
    const [component, setComponent] = useState({
        id: "",
        name: "",
        description: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setComponent(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (component.id && component.name && component.description) {
            onAdd(component);
            setComponent({ id: "", name: "", description: "" });
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="id"
                value={component.id}
                onChange={handleChange}
                placeholder="Component ID"
                required
            />
            <input
                type="text"
                name="name"
                value={component.name}
                onChange={handleChange}
                placeholder="Component Name"
                required
            />
            <input
                type="text"
                name="description"
                value={component.description}
                onChange={handleChange}
                placeholder="Component Description"
                required
            />
            <button type="submit">Add Component</button>
        </form>
    );
}