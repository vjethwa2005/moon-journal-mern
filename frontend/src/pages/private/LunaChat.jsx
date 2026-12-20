
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { apiFetch } from "../../api";
import "../../styles/LunaChat.css";

const LunaChat = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi, I'm Luna 🌙 How are you feeling today?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // User decides whether Luna can read journal entries
  const [allowJournalAccess, setAllowJournalAccess] = useState(false);

  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    // Show the user's message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message
      }
    ]);

    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("moon_journal_token");

      if (!token) {
        throw new Error("Please log in to chat with Luna.");
      }

      const res = await apiFetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          message,
          allowJournalAccess
        })
      });

      // Read the server response as text
      const responseText = await res.text();

      console.log("Status:", res.status);
      console.log("URL:", res.url);
      console.log("Response:", responseText);

      // Convert response into JSON
      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "The server returned HTML instead of JSON. Check your backend URL and /api/chat route."
        );
      }

      // Check for server errors
      if (!res.ok) {
        throw new Error(
          data.message || "Failed to contact Luna"
        );
      }

      // Display Luna's response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "I'm here, but couldn't respond."
        }
      ]);

    } catch (error) {
      console.error("Luna chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry, something went wrong: ${error.message}`
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="luna-page">
      <div className="luna-chat">

        {/* Header */}
        <header className="luna-header">
          <div className="luna-avatar">☾</div>

          <div>
            <h1>Luna</h1>
            <p>Your gentle journaling companion</p>
          </div>
        </header>

        {/* Chat Messages */}
        <div className="luna-messages" aria-live="polite">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`luna-message ${msg.role}`}
            >
              {msg.role === "assistant" ? (
                <div className="luna-markdown">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
            </div>
          ))}

          {loading && (
            <div className="luna-message assistant">
              Luna is thinking... 🌙
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Journal Access Permission */}
        <label
          className="flex items-center gap-3 px-6 py-3
                     text-sm text-purple-800
                     border-t border-purple-100
                     cursor-pointer"
        >
          <input
            type="checkbox"
            checked={allowJournalAccess}
            onChange={(e) =>
              setAllowJournalAccess(e.target.checked)
            }
            className="accent-purple-700 w-4 h-4"
          />

          <span>
            Allow Luna to read my journal entries
          </span>
        </label>

        {/* Message Input */}
        <form className="luna-form" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Share what's on your mind..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            aria-label="Message Luna"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            Send
          </button>
        </form>

        {/* Disclaimer */}
        <p className="luna-disclaimer">
          Luna is an AI companion, not a mental health professional.
          Journal entries are shared with the AI provider only
          when you enable journal access.
        </p>

      </div>
    </div>
  );
};

export default LunaChat;
