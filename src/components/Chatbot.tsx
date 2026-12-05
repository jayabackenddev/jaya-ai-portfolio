
import { useState } from "react";
import {
  Bot, X, Send, Sparkles, User, MessageCircle
} from "lucide-react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I'm Jaya's AI portfolio assistant. Ask me about her skills, projects, experience or technical background."
    }
  ]);

  async function sendMessage(text = input) {
    const question = text.trim();
    if (!question || loading) return;

    setMessages(prev => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question })
      });

      if (!response.ok) throw new Error("API unavailable");

      const data = await response.json();
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: data.response || data.answer || "I couldn't generate a response."
        }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: "The AI service is currently unavailable. Please try again later or contact Jaya directly at jaya.ai.tech@gmail.com."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button className="chat-launcher" onClick={() => setOpen(!open)}
        aria-label="Open AI assistant">
        {open ? <X /> : <MessageCircle />}
        {!open && <span className="chat-ping" />}
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar"><Bot /></div>
            <div>
              <strong>Jaya's AI Assistant</strong>
              <span><i /> Online assistant</span>
            </div>
            <button onClick={() => setOpen(false)}><X /></button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={index}>
                <span className="message-avatar">
                  {message.role === "assistant" ? <Bot /> : <User />}
                </span>
                <p>{message.text}</p>
              </div>
            ))}
            {loading && <div className="typing-indicator">Jaya's assistant is thinking...</div>}
          </div>

          <div className="chat-suggestions">
            {["Tell me about Jaya", "Explain her AI projects", "What are her skills?"].map(q =>
              <button key={q} onClick={() => sendMessage(q)}>{q}</button>
            )}
          </div>

          <form className="chat-input" onSubmit={e => {
            e.preventDefault();
            sendMessage();
          }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              placeholder="Ask me anything..." />
            <button type="submit" disabled={loading || !input.trim()}>
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
