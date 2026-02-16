import CharacterInput from "./CharacterInput";
import CounterDisplay from "./CounterDisplay";
import useCharacterCounter from "./useCharacterCounter";

function App() {
  const { message, handleChange, remaining, warning } = useCharacterCounter();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Live Character Counter</h2>

      <CharacterInput message={message} handleChange={handleChange} />

      <CounterDisplay
        total={message.length}
        remaining={remaining}
        warning={warning}
      />
    </div>
  );
}

export default App;
