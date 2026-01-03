import MessageCard from "./MessageCard";

export default function MessageList({ messages, onSelect }) {
  return (
    <div>
      {messages.map((msg) => (
        <MessageCard
          key={msg._id}
          message={msg}
          onClick={() => onSelect(msg)}
        />
      ))}
    </div>
  );
}
