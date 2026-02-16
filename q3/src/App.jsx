import TemperatureInput from "./TemperatureInput";
import useTemperatureConverter from "./useTemperatureConverter";

function App() {
  const { celsius, fahrenheit, handleCelsiusChange, handleFahrenheitChange } =
    useTemperatureConverter();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Temperature Converter</h2>

      <TemperatureInput
        celsius={celsius}
        fahrenheit={fahrenheit}
        onCelsiusChange={handleCelsiusChange}
        onFahrenheitChange={handleFahrenheitChange}
      />
    </div>
  );
}

export default App;
