function getColorForType(type) {
  return {
    image: 'rgba(75, 145, 255, 0.2)',
    text: 'rgba(255, 190, 60, 0.15)',
    shape: 'rgba(255, 100, 100, 0.2)',
    artboard: 'transparent'
  }[type] || 'rgba(200, 200, 200, 0.2)';
}

export default function WireframePreview({ layout }) {
  const rootId = layout.rootNodes?.[0];
  const artboard = layout.nodes?.[rootId];

  if (!artboard) {
    return <div className="preview-empty">No layout loaded.</div>;
  }

  return (
    <div className="preview-shell">
      <div className="preview-canvas" style={{ aspectRatio: `${artboard.width} / ${artboard.height}` }}>
        {artboard.children?.map((nodeId) => {
          const node = layout.nodes[nodeId];
          if (!node) return null;
          return (
            <div
              key={nodeId}
              className="preview-node"
              style={{
                left: `${node.nx * 100}%`,
                top: `${node.ny * 100}%`,
                width: `${node.nw * 100}%`,
                height: `${node.nh * 100}%`,
                backgroundColor: getColorForType(node.type),
                borderColor: node.type === 'text' ? '#d4af37' : '#5b7bff'
              }}
            >
              <div className="preview-label">{node.name || node.data?.content || node.type}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
