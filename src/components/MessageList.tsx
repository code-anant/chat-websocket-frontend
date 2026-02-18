import { useEffect, useRef } from "react";

interface Props {
  messages: string[];
}

const MessageList = ({ messages }: Props) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="messages">
      {messages.map((msg, index) => (
        <div key={index} className="message">
          {msg}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;
