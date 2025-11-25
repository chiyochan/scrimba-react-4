import { useState } from "react";
import appManifest from "../data/Workspace.json";
import SoftwareSystem from "./SoftwareSystem";
import Container from "./Container";
import ApplicationComponent from "./ApplicationComponent";
import People from "./People";
import RenderMermaid from './MermaidChart';

// Import the system context diagram as text
import systemContext from '../data/system-context.md?raw'
import c4Container from '../data/c4-container.md?raw'
import c4Component from '../data/c4-component.md?raw'


export default function ManifestBuilder() { 
    const [manifest, setManifest] = useState(appManifest);

    // State for editing people
    const [editingPersonId, setEditingPersonId] = useState(null);
    const [editPerson, setEditPerson] = useState({
        id: "",
        name: "",
        description: "",
        tags: ""
    });

    // State to track which system and container to add to
    const [selectedSystemId, setSelectedSystemId] = useState("");
    const [selectedContainerId, setSelectedContainerId] = useState("");

    const { name, description, model } = manifest;
    const people = model?.people || [];
    const softwareSystems = model?.softwareSystems || [];
    const relationships = model?.relationships || [];

    // Handler to add a person from People component
    function handleAddPerson(newPerson) {
        setManifest(prev => ({
            ...prev,
            model: {
                ...prev.model,
                people: [
                    ...(prev.model.people || []),
                    newPerson
                ]
            }
        }));
    }

    // Handler to start editing a person
    function handleEditPerson(person) {
        setEditingPersonId(person.id);
        setEditPerson(person);
    }

    // Handler for edit form field changes
    function handleEditPersonChange(e) {
        const { name, value } = e.target;
        setEditPerson(prev => ({
            ...prev,
            [name]: value
        }));
    }

    // Handler to save edited person
    function handleSavePerson(e) {
        e.preventDefault();
        setManifest(prev => ({
            ...prev,
            model: {
                ...prev.model,
                people: prev.model.people.map(p =>
                    p.id === editingPersonId ? { ...editPerson } : p
                )
            }
        }));
        setEditingPersonId(null);
        setEditPerson({ id: "", name: "", description: "", tags: "" });
    }

    // Handler to cancel editing
    function handleCancelEdit() {
        setEditingPersonId(null);
        setEditPerson({ id: "", name: "", description: "", tags: "" });
    }

    // Handler to add a software system from SoftwareSystem component
    function handleAddSystem(newSystem) {
        setManifest(prev => ({
            ...prev,
            model: {
                ...prev.model,
                softwareSystems: [
                    ...(prev.model.softwareSystems || []),
                    newSystem
                ]
            }
        }));
    }

    // Handler to add a container to a selected software system
    function handleAddContainer(newContainer) {
        if (!selectedSystemId) return;
        setManifest(prev => ({
            ...prev,
            model: {
                ...prev.model,
                softwareSystems: prev.model.softwareSystems.map(system =>
                    system.id === selectedSystemId
                        ? {
                            ...system,
                            containers: [
                                ...(system.containers || []),
                                newContainer
                            ]
                        }
                        : system
                )
            }
        }));
    }

    // Handler to add a component to a selected container in a selected system
    function handleAddComponent(newComponent) {
        if (!selectedSystemId || !selectedContainerId) return;
        setManifest(prev => ({
            ...prev,
            model: {
                ...prev.model,
                softwareSystems: prev.model.softwareSystems.map(system =>
                    system.id === selectedSystemId
                        ? {
                            ...system,
                            containers: (system.containers || []).map(container =>
                                container.id === selectedContainerId
                                    ? {
                                        ...container,
                                        components: [
                                            ...(container.components || []),
                                            newComponent
                                        ]
                                    }
                                    : container
                            )
                        }
                        : system
                )
            }
        }));
    }

    // Get containers for the selected system
    const selectedSystem = softwareSystems.find(s => s.id === selectedSystemId);
    const containers = selectedSystem?.containers || [];

    return (
        <section className="manifest-builder">
            <h2>App Manifest</h2>
            <h3>{name}</h3>
            <p>{description}</p>
            <h4>Add Person</h4>
            <People onAdd={handleAddPerson} />

            <h4>People</h4>
            <ul>
                {people.map(person =>
                    editingPersonId === person.id ? (
                        <li key={person.id}>
                            <form onSubmit={handleSavePerson} style={{ display: "inline" }}>
                                <input
                                    type="text"
                                    name="id"
                                    value={editPerson.id}
                                    onChange={handleEditPersonChange}
                                    placeholder="ID"
                                    required
                                    disabled // Don't allow editing ID
                                />
                                <input
                                    type="text"
                                    name="name"
                                    value={editPerson.name}
                                    onChange={handleEditPersonChange}
                                    placeholder="Name"
                                    required
                                />
                                <input
                                    type="text"
                                    name="description"
                                    value={editPerson.description}
                                    onChange={handleEditPersonChange}
                                    placeholder="Description"
                                    required
                                />
                                <input
                                    type="text"
                                    name="tags"
                                    value={editPerson.tags}
                                    onChange={handleEditPersonChange}
                                    placeholder="Tags"
                                    required
                                />
                                <button type="submit">Save</button>
                                <button type="button" onClick={handleCancelEdit}>Cancel</button>
                            </form>
                        </li>
                    ) : (
                        <li key={person.id}>
                            <strong>{person.name}</strong>: {person.description}{" "}
                            <button type="button" onClick={() => handleEditPerson(person)}>
                                Edit
                            </button>
                        </li>
                    )
                )}
            </ul>

            <h4>Add Software System</h4>
            <SoftwareSystem onAdd={handleAddSystem} />

            <h4>Add Container to a Software System</h4>
            <label>
                Select System:
                <select
                    value={selectedSystemId}
                    onChange={e => {
                        setSelectedSystemId(e.target.value);
                        setSelectedContainerId(""); // Reset container selection when system changes
                    }}
                    required
                >
                    <option value="">-- Select --</option>
                    {softwareSystems.map(system => (
                        <option key={system.id} value={system.id}>
                            {system.name}
                        </option>
                    ))}
                </select>
            </label>
            {selectedSystemId && (
                <Container onAdd={handleAddContainer} />
            )}

            <h4>Add Component to a Container</h4>
            <label>
                Select Container:
                <select
                    value={selectedContainerId}
                    onChange={e => setSelectedContainerId(e.target.value)}
                    required
                    disabled={!selectedSystemId}
                >
                    <option value="">-- Select --</option>
                    {containers.map(container => (
                        <option key={container.id} value={container.id}>
                            {container.name}
                        </option>
                    ))}
                </select>
            </label>
            {selectedContainerId && (
                <ApplicationComponent onAdd={handleAddComponent} />
            )}

            <h4>Software Systems</h4>
            <ul>
                {softwareSystems.map(system => (
                    <li key={system.id}>
                        <strong>{system.name}</strong>: {system.description}
                        {system.containers && system.containers.length > 0 && (
                            <ul>
                                {system.containers.map(container => (
                                    <li key={container.id}>
                                        <strong>{container.name}</strong>
                                        {container.technology && <> ({container.technology})</>}
                                        {container.description && <>: {container.description}</>}
                                        {container.components && container.components.length > 0 && (
                                            <ul>
                                                {container.components.map(component => (
                                                    <li key={component.id}>
                                                        <strong>{component.name}</strong>
                                                        {component.description && <>: {component.description}</>}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
            <h4>Relationships</h4>
            <ul>
                {relationships.map((rel, idx) => (
                    <li key={idx}>
                        <strong>{rel.sourceId}</strong> → <strong>{rel.destinationId}</strong>: {rel.description}
                    </li>
                ))}
            </ul>

              
      <RenderMermaid 
        mermaidCode={systemContext}
        mermaidConfig={{ startOnLoad: true }}
      />   

      <RenderMermaid 
        mermaidCode={c4Container}
        mermaidConfig={{ startOnLoad: true }}
      />

      <RenderMermaid 
        mermaidCode={c4Component}
        mermaidConfig={{ startOnLoad: true }}
      />
        </section>
    )
}