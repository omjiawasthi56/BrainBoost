import { useEffect, useRef } from "react";
import Message from "./Message";
import "../Css/ChatMessages.css";

export default function ChatMessages({
  messages,
  isTyping,
}) {

  const bottomRef = useRef(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, isTyping]);

  return (

    <div className="papa">
      <div className="chat-messages">

      {messages.map((message) => (

        <Message
          key={message.id}
          message={message}
        />

      ))}

      {isTyping && (

        <div className="typing-row">

          <div className="typing-avatar">
            🤖
          </div>

          <div className="typing-bubble">

            <span></span>
            <span></span>
            <span></span>

          </div>

        </div>

      )}

      <div ref={bottomRef}></div>

    </div>
    </div>
    

  );

}