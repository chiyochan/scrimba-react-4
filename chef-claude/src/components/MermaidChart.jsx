import RenderMermaid from "react-x-mermaid";

export default function MermaidChart({ mermaidCode, mermaidConfig }) {
    return (
        <div className="mermaid-chart">
            <RenderMermaid 
                mermaidCode={mermaidCode}
                mermaidConfig={mermaidConfig}
            />
        </div>
    );
}