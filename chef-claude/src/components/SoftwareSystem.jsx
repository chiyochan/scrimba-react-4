import { useState } from "react";

export default function SoftwareSystem({ onAdd }) {
    const [system, setSystem] = useState({
        id: "",
        name: "",
        description: "",
        tags: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setSystem(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (system.id && system.name && system.description) {
            onAdd(system);
            setSystem({ id: "", name: "", description: "", tags: "" });
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="id"
                value={system.id}
                onChange={handleChange}
                placeholder="System ID"
                required
            />
            <input
                type="text"
                name="name"
                value={system.name}
                onChange={handleChange}
                placeholder="System Name"
                required
            />
            <input
                type="text"
                name="description"
                value={system.description}
                onChange={handleChange}
                placeholder="System Description"
                required
            />
            <input
                type="text"
                name="tags"
                value={system.tags}
                onChange={handleChange}
                placeholder="Tags"
            />
            <button type="submit">Add Software System</button>
        </form>
    );
}