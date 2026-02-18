# 🚀 WebSocket Chat Frontend

### React + TypeScript + Vite

A real-time chat frontend built using **React**, **TypeScript**, and **Vite**, powered by the native **WebSocket API** for low-latency, bidirectional communication.

This application connects to a Node.js WebSocket server and enables instant message broadcasting between multiple clients.

---

## 📌 Overview

This project demonstrates:

- Persistent WebSocket connection handling
- Real-time UI updates
- Type-safe architecture using TypeScript
- Optimized Vite build setup
- Clean and scalable folder structure

---

## 🏗️ Architecture

```
React (Vite + TS)
        │
        │ ws://localhost:8080
        ▼
Node.js WebSocket Server
```

### Communication Flow

1. Client initializes WebSocket connection on mount.
2. Server upgrades HTTP connection to WebSocket.
3. Persistent TCP connection is established.
4. Messages are exchanged in real time.
5. UI updates instantly via React state.

---

## 🛠 Tech Stack

| Layer     | Technology |
| --------- | ---------- |
| Framework | React 18   |
| Language  | TypeScript |
| Bundler   | Vite       |
| Protocol  | WebSocket  |
| Styling   | CSS        |

---

## 📂 Project Structure

```
src/
│
├── components/
│   └── ChatWindow.tsx
    └── MessageInput.tsx
    └── MessageList.tsx
│
├── hooks/
│   └── useWebSocket.ts
│
├── App.tsx
├── main.tsx
└── styles.css
```

---

# ⚙️ Getting Started

## 1️⃣ Install Dependencies

```bash
npm install
```

## 2️⃣ Run Development Server

```bash
npm run dev
```

Application runs at:

```
http://localhost:5173
```

⚠️ Make sure your backend WebSocket server is running at:

```
ws://localhost:8080
```

---

# 🔌 WebSocket Implementation Example

```tsx
import ChatWindow from "./components/ChatWindow";
import { useWebSocket } from "./hooks/useWebSocket";
import "./styles.css";

function App() {
  const { messages, sendMessage, isConnected } = useWebSocket(
    "ws://localhost:8080",
  );

  return (
    <div className="app">
      <ChatWindow
        messages={messages}
        onSend={sendMessage}
        isConnected={isConnected}
      />
    </div>
  );
}

export default App;
```

---

# 📡 WebSocket Lifecycle Events

| Event       | Description                              |
| ----------- | ---------------------------------------- |
| `onopen`    | Triggered when connection is established |
| `onmessage` | Triggered when message is received       |
| `onerror`   | Triggered on error                       |
| `onclose`   | Triggered when connection closes         |

---

# 🧠 Engineering Concepts Demonstrated

- Persistent TCP communication
- Full-duplex messaging
- Event-driven architecture
- React lifecycle management (`useEffect`)
- Stable socket reference (`useRef`)
- Type safety with TypeScript
- Fast HMR via Vite

---

# 🔐 Production Considerations

- Use `wss://` instead of `ws://`
- Add authentication (JWT)
- Validate message schema
- Centralize socket state for scaling
