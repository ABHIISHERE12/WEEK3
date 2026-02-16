function CharacterInput({ message, handleChange }) {
  return (
    <textarea
      value={message}
      onChange={handleChange}
      placeholder="Type your message..."
      rows="4"
      cols="40"
    />
  );
}

export default CharacterInput;
