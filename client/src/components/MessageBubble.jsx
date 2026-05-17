export default function MessageBubble({ message }) {
  const bubbleClass = message.role === 'user' ? 'bubble user' : 'bubble assistant';

  return (
    <div className={bubbleClass}>
      <div className="bubble-role">{message.role === 'user' ? 'You' : 'Assistant'}</div>
      <div>{message.content}</div>
    </div>
  );
}
