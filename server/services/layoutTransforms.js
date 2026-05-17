export function resizeArtboard(layout, newWidth, newHeight) {
  const updated = structuredClone(layout);
  const rootId = updated.rootNodes[0];
  const artboard = updated.nodes[rootId];
  const oldWidth = artboard.width;
  const oldHeight = artboard.height;

  artboard.width = newWidth;
  artboard.height = newHeight;
  artboard.nw = 1;
  artboard.nh = 1;

  Object.values(updated.nodes).forEach((node) => {
    if (node.type === 'artboard') return;
    node.x = Math.round((node.nx ?? node.x / oldWidth) * newWidth);
    node.y = Math.round((node.ny ?? node.y / oldHeight) * newHeight);
    node.width = Math.round((node.nw ?? node.width / oldWidth) * newWidth);
    node.height = Math.round((node.nh ?? node.height / oldHeight) * newHeight);
    node.nx = Number((node.x / newWidth).toFixed(4));
    node.ny = Number((node.y / newHeight).toFixed(4));
    node.nw = Number((node.width / newWidth).toFixed(4));
    node.nh = Number((node.height / newHeight).toFixed(4));
  });

  return updated;
}

export function updateNodePosition(layout, nodeId, x, y) {
  const updated = structuredClone(layout);
  const artboard = updated.nodes[updated.rootNodes[0]];
  const node = updated.nodes[nodeId];
  if (!node) return updated;

  node.x = x;
  node.y = y;
  node.nx = Number((x / artboard.width).toFixed(4));
  node.ny = Number((y / artboard.height).toFixed(4));

  return updated;
}

export function scaleNode(layout, nodeId, scale) {
  const updated = structuredClone(layout);
  const artboard = updated.nodes[updated.rootNodes[0]];
  const node = updated.nodes[nodeId];
  if (!node) return updated;

  node.width = Math.round(node.width * scale);
  node.height = Math.round(node.height * scale);
  node.nw = Number((node.width / artboard.width).toFixed(4));
  node.nh = Number((node.height / artboard.height).toFixed(4));
  if (node.style?.fontSize) {
    node.style.fontSize = Math.max(12, Math.round(node.style.fontSize * scale));
  }
  return updated;
}
