import ChatWindow from './components/ChatWindow.jsx';
import ChatInput from './components/ChatInput.jsx';
import JsonViewer from './components/JsonViewer.jsx';
import WireframePreview from './components/WireframePreview.jsx';
import { useLayoutAgent } from './hooks/useLayoutAgent.js';

function App() {
  const { layout, messages, loading, sendMessage, error } = useLayoutAgent();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Compra Layout Agent</h1>
          <p>Chat with the layout assistant to update the design JSON.</p>
        </div>
      </header>

      <main className="grid-layout">
        <section className="panel panel-chat">
          <ChatWindow messages={messages} />
          <ChatInput onSend={sendMessage} loading={loading} />
          {error && <div className="error-banner">{error}</div>}
        </section>

        <section className="panel panel-preview">
          <div className="panel-block">
            <h2>Wireframe Preview</h2>
            <WireframePreview layout={layout} />
          </div>

          <div className="panel-block">
            <h2>Layout JSON</h2>
            <JsonViewer layout={layout} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
