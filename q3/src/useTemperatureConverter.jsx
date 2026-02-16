import { useState, useEffect } from "react";

function useTemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastEdited, setLastEdited] = useState(null);

  // Sync when Celsius changes
  useEffect(() => {
    if (lastEdited === "celsius" && celsius !== "") {
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      setFahrenheit(f.toFixed(2));
    }
  }, [celsius, lastEdited]);

  // Sync when Fahrenheit changes
  useEffect(() => {
    if (lastEdited === "fahrenheit" && fahrenheit !== "") {
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      setCelsius(c.toFixed(2));
    }
  }, [fahrenheit, lastEdited]);

  const handleCelsiusChange = (e) => {
    setLastEdited("celsius");
    setCelsius(e.target.value);
  };

  const handleFahrenheitChange = (e) => {
    setLastEdited("fahrenheit");
    setFahrenheit(e.target.value);
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  };
}

export default useTemperatureConverter;
