import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
}

const MessageInput = ({ onSend }: Props) => {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="input-container">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message…"
        enterKeyHint="send"
        onKeyDown={(e) => e.key === "Enter" && send()}
      />
      <button onClick={send}>➤</button>
    </div>
  );
};

export default MessageInput;
