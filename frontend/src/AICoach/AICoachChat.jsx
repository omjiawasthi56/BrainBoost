import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../AICoach/AICoachChat.css";
import { useNavigate } from "react-router-dom";

export default function AICoachChat() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text:
        "Hi! I'm your BrainBoost AI Coach. Ask me anything about your studies, roadmap, weak topics, or preparation."
    }
  ]);

  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);


  // --------------------------------------------------
  // AUTO SCROLL
  // --------------------------------------------------

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [messages]);


  // --------------------------------------------------
  // SEND MESSAGE
  // --------------------------------------------------

  const sendMessage = async () => {

    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) {
      return;
    }


    const userMessage = {
      sender: "user",
      text: trimmedMessage
    };


    setMessages(prev => [
      ...prev,
      userMessage
    ]);

    setMessage("");
    setLoading(true);


    try {

      const token =
        localStorage.getItem("token");


      const response = await axios.post(

        " https://brainboost-backend-xh86.onrender.com/api/coach/chat",

        {
          message: trimmedMessage,

          history: messages.slice(-10)
        },

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }

      );


      if (response.data.success) {

        setMessages(prev => [

          ...prev,

          {
            sender: "ai",
            text: response.data.reply
          }

        ]);

      }

    }

    catch (error) {

      console.error(
        "AI Coach Chat:",
        error
      );

      toast.error(
        error.response?.data?.message ||
        "AI Coach is currently unavailable."
      );

    }

    finally {

      setLoading(false);

    }

  };


  // --------------------------------------------------
  // ENTER KEY
  // --------------------------------------------------

  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {

      e.preventDefault();

      sendMessage();

    }

  };


  // --------------------------------------------------
  // QUICK PROMPTS
  // --------------------------------------------------

  const quickPrompts = [

    "What should I study today?",

    "Help me improve my weak topics",

    "Create a revision strategy",

    "How can I prepare for placements?"

  ];


  const usePrompt = (prompt) => {

    setMessage(prompt);

  };


  return (

    <div className="ai-coach-chat-page">


      {/* HEADER */}

      <header className="coach-chat-header">

        <div className="coach-chat-brand">

          <div className="coach-chat-icon">
            ✦
          </div>

          <div>

            <h1>
              Ask AI Coach
            </h1>

            <p>
              Your personalized learning companion
            </p>

          </div>

        </div>


<button
  className="coach-back-btn"
  onClick={() => navigate(-1)}
>
  ←
  <span>Back</span>
</button>
      </header>



      {/* CHAT CONTAINER */}

      <main className="coach-chat-container">


        {/* WELCOME */}

        <div className="coach-welcome">

          <div className="welcome-icon">
            ✦
          </div>

          <h2>
            How can I help you learn?
          </h2>

          <p>
            Ask questions, get explanations,
            plan your study sessions, or improve
            your weak areas.
          </p>

        </div>



        {/* QUICK PROMPTS */}

        <div className="quick-prompts">

          {quickPrompts.map(
            (prompt, index) => (

              <button
                key={index}
                onClick={() =>
                  usePrompt(prompt)
                }
              >
                {prompt}
              </button>

            )
          )}

        </div>



        {/* MESSAGES */}

        <div className="coach-messages">

          {messages.map(
            (msg, index) => (

              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? "coach-message user-message"
                    : "coach-message ai-message"
                }
              >

                {msg.sender === "ai" && (

                  <div className="message-avatar">
                    ✦
                  </div>

                )}

                <div className="message-bubble">

                  {msg.text}

                </div>

              </div>

            )
          )}



          {/* TYPING */}

          {loading && (

            <div className="coach-message ai-message">

              <div className="message-avatar">
                ✦
              </div>

              <div className="message-bubble typing">

                <span></span>
                <span></span>
                <span></span>

              </div>

            </div>

          )}

          <div ref={messagesEndRef} />

        </div>

      </main>



      {/* INPUT */}

      <footer className="coach-chat-input-area">

        <div className="coach-input-wrapper">

          <textarea

            value={message}

            onChange={(e) =>
              setMessage(e.target.value)
            }

            onKeyDown={handleKeyDown}

            placeholder="Ask your AI Coach anything..."

            rows={1}

          />

          <button

            className="coach-send-btn"

            disabled={
              !message.trim() ||
              loading
            }

            onClick={sendMessage}

          >

            ➤

          </button>

        </div>

        <small>
          BrainBoost AI can make mistakes. Verify
          important information.
        </small>

      </footer>

    </div>

  );
}