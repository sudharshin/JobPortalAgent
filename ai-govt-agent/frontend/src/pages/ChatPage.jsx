import { useState, useRef, useEffect } from "react";
import axios from "axios";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [agent, setAgent] = useState("study");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setInput("");
    setLoading(true);

    try {
      let endpoint = "";

      if (agent === "study") endpoint = "/study";
      else if (agent === "doubt") endpoint = "/doubt";
      else if (agent === "planner") endpoint = "/planner";
      else if (agent === "mock") endpoint = "/mock-test";

      const res = await axios.post(`http://127.0.0.1:8000${endpoint}`, {
        query: input,
        goal: input,
      });

      const botMsg = {
        sender: "bot",
        agent: agent,
        text:
          res.data.response ||
          res.data.plan ||
          res.data.questions ||
          "No response",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Govt Exam AI Chat</h2>

      {/* Agent Selector */}
      <select value={agent} onChange={(e) => setAgent(e.target.value)}>
        <option value="study">Study</option>
        <option value="doubt">Doubt</option>
        <option value="planner">Planner</option>
        <option value="mock">Mock Test</option>
      </select>

      {/* Chat */}
      <div style={styles.chatBox}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={
              msg.sender === "user"
                ? styles.userMsg
                : styles.botMsg
            }
          >
            {msg.sender === "bot" && (
              <small>{msg.agent.toUpperCase()} AGENT</small>
            )}
            <div style={{ whiteSpace: "pre-wrap" }}>{msg.text}</div>
          </div>
        ))}

        {loading && <div style={styles.botMsg}>Typing...</div>}
        <div ref={chatEndRef}></div>
      </div>

      {/* Input */}
      <div style={styles.inputBox}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },
  header: { textAlign: "center" },

  chatBox: {
    height: "400px",
    overflowY: "auto",
    border: "1px solid #ccc",
    padding: "10px",
    marginTop: "10px",
  },

  userMsg: {
    textAlign: "right",
    margin: "10px",
    background: "#DCF8C6",
    padding: "8px",
    borderRadius: "8px",
  },

  botMsg: {
    textAlign: "left",
    margin: "10px",
    background: "#eee",
    padding: "8px",
    borderRadius: "8px",
  },

  inputBox: {
    display: "flex",
    marginTop: "10px",
    gap: "10px",
  },
};

export default ChatPage;