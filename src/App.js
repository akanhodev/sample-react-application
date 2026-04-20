import React, { useState } from "react";
import Child from "./Child";
import List from "./List";

export default function App() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(["Apple", "Banana", "Orange"]);

  const addItem = () => {
    setItems([...items, "New Item"]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Debugging App</h1>

      <h2>Counter Section</h2>
      <Child count={count} />

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <h2>List Section</h2>
      <List items={items} />

      <button onClick={addItem}>Add Item</button>
    </div>
  );
}
