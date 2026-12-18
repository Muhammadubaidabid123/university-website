import { useState } from "react";

const API_URL = "http://127.0.0.1:8000/api/chat/";

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Assalam-o-Alaikum! Main aapki kya madad kar sakta hoon?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const updatedMessages = [...messages, { role: "user", content: text }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (response.ok && data.reply) {
        setMessages([
          ...updatedMessages,
          { role: "assistant", content: data.reply },
        ]);
      } else {
        setMessages([
          ...updatedMessages,
          {
            role: "assistant",
            content: `Error: ${data.error || "Jawab hasil nahi ho saka."}`,
          },
        ]);
      }
    } catch {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Django server se rabta nahi ho saka. Check karein ke server chal raha hai.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 640, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <div
        style={{
          minHeight: 320,
          maxHeight: 450,
          overflowY: "auto",
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 16,
          marginBottom: 12,
        }}
      >
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: 10 }}>
            <strong>{msg.role === "user" ? "Aap" : "Assistant"}:</strong>{" "}
            <span>{msg.content}</span>
          </div>
        ))}
        {loading && <p><em>Soch raha hai...</em></p>}
      </div>

      <form onSubmit={handleSend} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Apna sawal likhein..."
          style={{ flex: 1, padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: "10px 18px", borderRadius: 6, cursor: "pointer" }}
        >
          Send
        </button>
      </form>
    </div>
  );
}