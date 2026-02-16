function CounterDisplay({ total, remaining, warning }) {
  return (
    <div>
      <p>Total Characters: {total}</p>
      <p>Remaining Characters: {remaining}</p>

      {warning && (
        <p style={{ color: "red" }}>⚠ Warning: You are close to the limit!</p>
      )}
    </div>
  );
}

export default CounterDisplay;
