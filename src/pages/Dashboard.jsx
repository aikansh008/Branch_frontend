import { useEffect, useState } from "react";
import {
  fetchMessages,
  fetchUrgentMessages
} from "../api/messageApi";
import MessageList from "../components/MessageList";
import MessageDetail from "../components/MessageDetail";
import SearchBar from "../components/SearchBar";

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadMessages();
  }, [filter]);

  const loadMessages = async () => {
    const res =
      filter === "urgent"
        ? await fetchUrgentMessages()
        : await fetchMessages();
    setMessages(res.data.data);
  };

  return (
    <div className="layout">
      <div className="sidebar">
        <h3>Agent Inbox</h3>

        <SearchBar setMessages={setMessages} />

        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("urgent")}>🔥 Urgent</button>
        </div>

        <MessageList messages={messages} onSelect={setSelected} />
      </div>

      <div className="content">
        {selected ? (
          <MessageDetail message={selected} reload={loadMessages} />
        ) : (
          <p>Select a message</p>
        )}
      </div>
    </div>
  );
}
