export function validateLayout(layout) {
  if (!layout || typeof layout !== 'object') {
    throw new Error('Layout must be a non-null object.');
  }
  if (!Array.isArray(layout.rootNodes)) {
    throw new Error('Layout must contain rootNodes array.');
  }
  if (!layout.nodes || typeof layout.nodes !== 'object') {
    throw new Error('Layout must contain nodes object.');
  }
  for (const nodeId of layout.rootNodes) {
    if (!layout.nodes[nodeId]) {
      throw new Error(`Missing root node: ${nodeId}`);
    }
  }
  return true;
}
