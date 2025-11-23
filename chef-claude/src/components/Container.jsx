import { useState } from "react";

export default function Container({ onAdd }) {
    const [container, setContainer] = useState({
        id: "",
        name: "",
        technology: "",
        description: "",
        components: []
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setContainer(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (container.id && container.name && container.description) {
            onAdd(container);
            setContainer({ id: "", name: "", technology: "", description: "", components: [] });
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="id"
                value={container.id}
                onChange={handleChange}
                placeholder="Container ID"
                required
            />
            <input
                type="text"
                name="name"
                value={container.name}
                onChange={handleChange}
                placeholder="Container Name"
                required
            />
            <input
                type="text"
                name="technology"
                value={container.technology}
                onChange={handleChange}
                placeholder="Technology"
            />
            <input
                type="text"
                name="description"
                value={container.description}
                onChange={handleChange}
                placeholder="Container Description"
                required
            />
            <button type="submit">Add Container</button>
        </form>
    );
}