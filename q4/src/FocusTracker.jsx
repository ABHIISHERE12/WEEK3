import { useState, useRef, useEffect } from "react";

function FocusTracker() {
  const [messages, setMessages] = useState([]);

  const inputRef = useRef(null);
  const focusCountRef = useRef(0);
  const prevMessageRef = useRef("");

  // Focus counter (does not re-render)
  const handleFocus = () => {
    focusCountRef.current += 1;
    console.log("Focus count:", focusCountRef.current);
  };

  const handleAddMessage = () => {
    const currentValue = inputRef.current.value;

    if (currentValue.trim() === "") return;

    setMessages((prev) => [...prev, currentValue]);

    prevMessageRef.current = currentValue; // track previous message
    inputRef.current.value = ""; // clear input manually
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  // Side effect: log whenever message list updates
  useEffect(() => {
    if (messages.length > 0) {
      console.log("New message added:", messages[messages.length - 1]);
    }
  }, [messages]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Focus Tracker</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type a message..."
        onFocus={handleFocus}
      />

      <button onClick={handleAddMessage} style={{ marginLeft: "10px" }}>
        Add Message
      </button>

      <button onClick={focusInput} style={{ marginLeft: "10px" }}>
        Focus Input
      </button>

      <h3 style={{ marginTop: "20px" }}>Message History</h3>

      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default FocusTracker;
