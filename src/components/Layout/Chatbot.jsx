import React, { useState } from "react";
import { FaComments, FaTimes, FaPaperPlane } from "react-icons/fa";
import "./Chatbot.css";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hi there! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { from: "user", text: input },
      {
        from: "bot",
        text: "🤖 Thanks for your message! Our agent will respond soon.",
      },
    ];

    setMessages(newMessages);
    setInput("");
  };

//   const questions = [
//   {
//     id: 1,
//     text: "Hi! What are you looking for today?",
//     options: [
//       { text: "Buy a property", nextId: 2 },
//       { text: "Rent a property", nextId: 3 },
//       { text: "General info", nextId: 4 },
//     ],
//   },
//   { id: 2, text: "Great! What type of property?", options: [{ text: "House" }, { text: "Apartment" }] },
//   { id: 3, text: "Awesome! What area are you interested in?", options: [{ text: "City center" }, { text: "Suburbs" }] },
//   { id: 4, text: "You can check our FAQ or contact us directly." },
// ];


  return (
    <div className="chatbot">
      {/* Chat Toggle Button */}
      <button
        className={`chat-toggle ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaComments />}
      </button>

      {/* Chat Window */}
      <div className={`chat-window ${isOpen ? "open" : ""}`}>
        <div className="chat-header">
          <h3>EstateHub Assistant</h3>
        </div>

        <div className="chat-body">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-msg ${msg.from}`}>
              <p>{msg.text}</p>
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={input}
            placeholder="Type a message..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
}
