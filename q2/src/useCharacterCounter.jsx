import { useState, useEffect } from "react";

const LIMIT = 50;

function useCharacterCounter() {
  const [message, setMessage] = useState("");
  const [remaining, setRemaining] = useState(LIMIT);
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    const remainingChars = LIMIT - message.length;
    setRemaining(remainingChars);

    if (remainingChars <= 10) {
      setWarning(true);
    } else {
      setWarning(false);
    }
  }, [message]);

  const handleChange = (e) => {
    const value = e.target.value;

    // Prevent typing beyond 50 characters
    if (value.length <= LIMIT) {
      setMessage(value);
    }
  };

  return { message, handleChange, remaining, warning };
}

export default useCharacterCounter;
