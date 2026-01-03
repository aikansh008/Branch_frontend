import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";

export default function MessageCard({ message, onClick }) {
  return (
    <div className={`message-card ${message.priority}`} onClick={onClick}>
      <div className="row">
        <strong>User {message.userId}</strong>
        <PriorityBadge priority={message.priority} />
      </div>

      <p>{message.body.slice(0, 60)}...</p>

      <div className="row">
        <StatusBadge status={message.status} />
        {message.slaBreached && (
          <span className="sla">⚠ SLA Breached</span>
        )}
      </div>

      {message.assignedTo && (
        <small>Assigned to {message.assignedTo}</small>
      )}
    </div>
  );
}
