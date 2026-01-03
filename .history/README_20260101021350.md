# 📬 Branch Messaging Application – Frontend

This is the **frontend application** for the Branch Messaging Platform.  
It is built to help **support agents efficiently manage, prioritize, and respond to high-volume customer inquiries** while clearly surfacing urgent issues.

The frontend integrates seamlessly with the custom backend APIs and reflects **all advanced backend features visually and interactively**.

---

## 🚀 Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **API Client:** Axios
- **Styling:** CSS (custom)
- **Real-time Ready:** Socket.IO compatible (optional extension)
- **State Management:** React Hooks

---

## 📁 Project Structure

frontend/
│
├── src/
│ ├── api/
│ │ └── messageApi.js # All backend API calls
│ │
│ ├── components/
│ │ ├── MessageList.jsx # List of incoming messages
│ │ ├── MessageCard.jsx # Individual message preview
│ │ ├── MessageDetail.jsx # Full message view & actions
│ │ ├── SearchBar.jsx # Message search
│ │ ├── CannedReplies.jsx # Predefined agent replies
│ │ ├── PriorityBadge.jsx # Priority indicator
│ │ └── StatusBadge.jsx # Message status indicator
│ │
│ ├── pages/
│ │ └── Dashboard.jsx # Main agent dashboard
│ │
│ ├── styles/
│ │ └── app.css # Global styles
│ │
│ ├── App.jsx # Root component
│ └── main.jsx # Application entry point
│
├── index.html
├── package.json
├── vite.config.js
└── README.md

---

## ✨ Features (Complete Breakdown)

### 1️⃣ Agent Inbox Dashboard
- Displays **all incoming customer messages**
- Sorted automatically by **urgency score and creation time**
- Designed for **multi-agent usage** (no authentication required)

---

### 2️⃣ Urgency & Priority Visualization
- Messages are visually highlighted based on priority:
  - 🔴 **Critical**
  - 🟠 **High**
  - 🔵 **Medium**
  - ⚪ **Low**
- Priority is calculated in the backend and reflected instantly in the UI

---

### 3️⃣ SLA Breach Visibility
- Messages that cross SLA time limits show:
⚠ SLA Breached
- Helps agents immediately identify delayed responses
- SLA logic is enforced by the backend and displayed in real time

---

### 4️⃣ Urgent Message Queue
- Dedicated **🔥 Urgent** filter
- Shows only **High** and **Critical** priority messages
- Enables faster handling of time-sensitive issues

---

### 5️⃣ Message Search
- Full-text search over message content
- Agents can search using keywords like:
- `loan`
- `rejected`
- `salary`
- `account`
- Backed by MongoDB text indexing via backend API

---

### 6️⃣ Agent Assignment (Concurrency Safe)
- Agents can **assign messages to themselves**
- Once assigned:
- Other agents cannot reassign the same message
- Assigned agent name is visible in the UI
- Prevents duplicate work across agents

---

### 7️⃣ Message Lifecycle Management
Each message progresses through states:
- **Open**
- **In Progress**
- **Resolved**

Agents can:
- Assign messages
- Mark messages as resolved
- Resolution time is tracked automatically

---

### 8️⃣ Canned Responses
- Predefined stock replies for faster response
- One-click copy to clipboard
- Examples:
- “Your loan is currently under review.”
- “We have escalated this to our team.”
- Reduces response time for common queries

---

### 9️⃣ Customer Context Display
- Displays:
- User ID
- Message content
- Assignment status
- Priority & SLA info
- Gives agents quick context before responding

---

### 🔄 Real-Time Ready (Optional Extension)
- Frontend is structured to support **Socket.IO**
- New incoming messages can be pushed live without refresh
- Mentioned as an extension in the demo

---

## 🔌 Backend Integration

The frontend connects to the backend via the following API endpoints:

| Feature | Endpoint |
|------|------|
| Fetch all messages | `GET /api/messages` |
| Fetch urgent messages | `GET /api/messages/urgent` |
| Search messages | `GET /api/messages/search?q=...` |
| Assign message | `PATCH /api/messages/:id/assign` |
| Resolve message | `PATCH /api/messages/:id/resolve` |

---

## 🛠️ Setup Instructions (From Scratch)

### 1️⃣ Prerequisites
- Node.js (v18+ recommended)
- npm

---

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start Frontend Server

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

### 4️⃣ Backend Requirement

Ensure the backend server is running at:

```
http://localhost:5000
```

---

## 🎥 Demo Walkthrough (Suggested Flow)
- Open Agent Dashboard
- Show urgent messages highlighted
- Perform a keyword search
- Open a critical message
- Assign it to an agent
- Show SLA breach warning (if applicable)
- Use canned response
- Resolve the message
- Brief code walkthrough

---

## 🧠 Design Philosophy
- Agent-first UX
- Clear urgency visualization
- Minimal clicks for resolution
- Scales with growing message volume
- Backend-driven business logic, frontend-driven usability

---

## 📦 Submission Notes
- Frontend is fully functional locally
- No authentication required (as specified)
- Easily deployable to any static hosting platform
- Designed to clearly demonstrate system capabilities within 10 minutes

---

## ✅ Conclusion
This frontend provides a clean, scalable, and intuitive interface for agents to manage customer conversations effectively, while showcasing all advanced backend features such as urgency detection, SLA tracking, assignment locking, and search.
