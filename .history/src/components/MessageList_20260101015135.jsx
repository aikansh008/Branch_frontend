export default function MessageList({ messages, onSelect }) {
  return (
    <div>
      {messages.map((msg) => (
        <div
          key={msg._id}
          className={`message-item ${msg.priority}`}
          onClick={() => onSelect(msg)}
        >
          <strong>User {msg.userId}</strong>
          <p>{msg.body.slice(0, 50)}...</p>
          <span>{msg.priority.toUpperCase()}</span>
        </div>
      ))}
    </div>
  );
}
