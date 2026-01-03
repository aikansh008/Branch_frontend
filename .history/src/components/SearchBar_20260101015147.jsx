import { searchMessages } from "../api/messageApi";
import { useState } from "react";

export default function SearchBar({ setMessages }) {
  const [q, setQ] = useState("");

  const search = async () => {
    const res = await searchMessages(q);
    setMessages(res.data.data);
  };

  return (
    <div>
      <input
        placeholder="Search messages"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button onClick={search}>Search</button>
    </div>
  );
}
