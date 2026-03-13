import { useState, useRef, useEffect } from "react";
import "./index.css";

function App() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!msg.trim()) return;

    setLoading(true);
    setError(null);
    const userMsg = msg;
    setMsg("");

    // Optimistically add user message
    setChat(prev => [...prev, { role: "user", content: userMsg }]);

    try {
      const res = await fetch("http://localhost:4000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: userMsg })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setChat(prev => [...prev, { role: "ai", content: data.reply }]);
    } catch (err) {
      console.error(err);
      setError(err.message);
      setChat(prev => [...prev, { role: "error", content: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="chat-container">
      <header className="chat-header">
        <h1> AI Assistant</h1>
      </header>

      <section className="messages-area">
        {chat.length === 0 && (
          <div className="message ai" style={{ alignSelf: 'center', textAlign: 'center', opacity: 0.6 }}>
            Hello! How can I help you today?
          </div>
        )}

        {chat.map((c, i) => (
          <div key={i} className={`message ${c.role}`}>
            {c.content}
          </div>
        ))}

        {loading && (
          <div className="message ai" style={{ opacity: 0.5 }}>
            Thinking...
          </div>
        )}
        <div ref={messagesEndRef} />
      </section>

      <form className="input-area" onSubmit={sendMessage}>
        <input
          placeholder="Type your message..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !msg.trim()}>
          {loading ? "..." : "Send"}
        </button>
      </form>
    </main>
  );
}

export default App;