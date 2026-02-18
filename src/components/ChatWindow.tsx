import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

interface Props {
  messages: string[];
  onSend: (message: string) => void;
  isConnected: boolean;
}

const ChatWindow = ({ messages, onSend, isConnected }: Props) => {
  return (
    <div className="chat-window">
      <header className="chat-header">
        <span className="title">Group Chat</span>
        <span className={`status-${isConnected ? "online" : "offline"}`}>
          {isConnected ? "Online" : "Offline"}
        </span>
      </header>

      <MessageList messages={messages} />
      <MessageInput onSend={onSend} />
    </div>
  );
};

export default ChatWindow;
