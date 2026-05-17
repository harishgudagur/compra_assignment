import MessageBubble from './MessageBubble.jsx';

export default function ChatWindow({ messages }) {
  return (
    <div className="chat-window">
      {messages.length === 0 && <p className="hint-text">Ask the agent to update the design.</p>}
      {messages.map((message, index) => (
        <MessageBubble key={index} message={message} />
      ))}
    </div>
  );
}
