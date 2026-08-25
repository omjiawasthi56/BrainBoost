import { useState, useRef } from "react";
import { FiPlus, FiMic } from "react-icons/fi";
import { IoArrowUp } from "react-icons/io5";
import "../Css/ChatInput.css";

export default function ChatInput({
  onSend,
  isTyping = false,
}) {
  const [message, setMessage] = useState("");

  const textareaRef = useRef(null);

  const resizeTextarea = () => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "24px";

    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  };

  const handleChange = (e) => {
    setMessage(e.target.value);
    resizeTextarea();
  };

  const sendMessage = () => {
    if (!message.trim() || isTyping) return;

    onSend(message.trim());

    setMessage("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "24px";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-input-wrapper">

      <div className="chat-input-container">

        {/* Left */}

        <button className="chat-icon-btn">
          <FiPlus size={20} />
        </button>

        {/* Textarea */}

        <textarea
          ref={textareaRef}
          rows={1}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Message BrainBoost..."
          className="chat-textarea"
        />

        {/* Right */}

        {message.trim() === "" ? (
          <button className="chat-icon-btn">
            <FiMic size={20} />
          </button>
        ) : (
          <button
            className="chat-send-btn"
            onClick={sendMessage}
            disabled={isTyping}
          >
            <IoArrowUp size={20} />
          </button>
        )}

      </div>

    </div>
  );
}