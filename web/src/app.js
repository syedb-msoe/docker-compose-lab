import React, { useEffect, useState } from "react";
import logo from "./logo.svg";
import "./app.css";

function App() {
  const [message, setMessage] = useState();
  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [status, setStatus] = useState("");

  const fetchColors = () => {
    fetch("http://127.0.0.1:5000")
      .then(res => res.json())
      .then(res => {
        if (Array.isArray(res.favorite_colors)) {
          const formatted = res.favorite_colors
            .map(obj => {
              const [name, color] = Object.entries(obj)[0];
              return `${name}: ${color}`;
            })
            .join(", ");
          setMessage(formatted);
        } else {
          setMessage("No colors found");
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchColors();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://127.0.0.1:5000/add-color", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, color })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStatus(`Added ${data.name}: ${data.color}`);
          setName("");
          setColor("");
          fetchColors();
        } else {
          setStatus(data.error || "Error adding color");
        }
      })
      .catch(() => setStatus("Error adding color"));
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>{message || "Loading..."}</p>
        <form onSubmit={handleSubmit} style={{ margin: "20px 0" }}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Color"
            value={color}
            onChange={e => setColor(e.target.value)}
            required
          />
          <button type="submit">Add Color</button>
        </form>
        <p>{status}</p>
      </header>
    </div>
  );
}

export default App;