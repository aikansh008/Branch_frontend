import { assignMessage, resolveMessage } from "../api/messageApi";
import CannedReplies from "./CannedReplies";

export default function MessageDetail({ message, reload }) {
  const assign = async () => {
    await assignMessage(message._id, "Agent-Aikansh");
    reload();
  };

  const resolve = async () => {
    await resolveMessage(message._id);
    reload();
  };

  return (
    <div>
      <h2>Message Detail</h2>

      <p><b>User:</b> {message.userId}</p>
      <p>{message.body}</p>

      <p><b>Status:</b> {message.status}</p>
      <p><b>Priority:</b> {message.priority}</p>

      {message.slaBreached && (
        <p className="sla-warning">⚠ SLA Breached</p>
      )}

      {!message.assignedTo && (
        <button onClick={assign}>Assign to me</button>
      )}

      {message.status !== "resolved" && (
        <button onClick={resolve}>Resolve</button>
      )}

      <CannedReplies />
    </div>
  );
}
