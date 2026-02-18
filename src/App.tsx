import ChatWindow from "./components/ChatWindow";
import { useWebSocket } from "./hooks/useWebSocket";
import "./styles.css";

function App() {
  const { messages, sendMessage, isConnected } =
    useWebSocket("ws://localhost:8080");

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
