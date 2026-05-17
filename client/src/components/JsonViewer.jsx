export default function JsonViewer({ layout }) {
  return (
    <div className="json-viewer">
      <pre>{JSON.stringify(layout, null, 2)}</pre>
    </div>
  );
}
