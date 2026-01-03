import { useEffect, useState } from "react";
import { fetchMessages } from "../api/messageApi";
import MessageList from "../components/MessageList";
import MessageDetail from "../components/MessageDetail";
import SearchBar from "../components/SearchBar";

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    const res = await fetchMessages();
    setMessages(res.data.data);
  };

  return (
    <div className="layout">
      <div className="sidebar">
        <SearchBar setMessages={setMessages} />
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
