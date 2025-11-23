import { useState } from "react";

export default function People({ onAdd }) {
    const [person, setPerson] = useState({
        id: "",
        name: "",
        description: "",
        tags: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setPerson(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (person.id && person.name && person.description && person.tags) {
            onAdd(person);
            setPerson({ id: "", name: "", description: "", tags: "" });
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="id"
                value={person.id}
                onChange={handleChange}
                placeholder="Person ID"
                required
            />
            <input
                type="text"
                name="name"
                value={person.name}
                onChange={handleChange}
                placeholder="Person Name"
                required
            />
            <input
                type="text"
                name="description"
                value={person.description}
                onChange={handleChange}
                placeholder="Description"
                required
            />
            <input
                type="text"
                name="tags"
                value={person.tags}
                onChange={handleChange}
                placeholder="Tags"
                required
            />
            <button type="submit">Add Person</button>
        </form>
    );
}