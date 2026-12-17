import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  // Task 1: Counter
  const [count, setCount] = useState(0);

  // Task 2: Show/Hide Text
  const [isVisible, setIsVisible] = useState(false);

  // Task 3: Input Value
  const [inputText, setInputText] = useState("");
  const [displayText, setDisplayText] = useState("");

  // Task 4: useRef
  const inputRef = useRef(null);

  // Task 5: Working with Object
  const [user, setUser] = useState({
    name: "Monib",
    age: 25,
  });

  // Task 6: useEffect
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return (
    <div className="container">
      <h1>Module 22 Assignment</h1>

      {/* Task 1 */}
      <div className="card">
        <h2>Task 1: useState Counter</h2>
        <h3>Count: {count}</h3>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
      </div>

      {/* Task 2 */}
      <div className="card">
        <h2>Task 2: Show/Hide Text</h2>
        <button onClick={() => setIsVisible(!isVisible)}>Show/Hide</button>
        {isVisible && <p>Hello React</p>}
      </div>

      {/* Task 3 */}
      <div className="card">
        <h2>Task 3: Input Value</h2>
        <input
          type="text"
          placeholder="Type something..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button onClick={() => setDisplayText(inputText)}>Show Value</button>
        <p>Output: {displayText}</p>
      </div>

      {/* Task 4 */}
      <div className="card">
        <h2>Task 4: useRef</h2>
        <input ref={inputRef} type="text" placeholder="Click button to focus" />
        <button onClick={() => inputRef.current.focus()}>Focus Input</button>
      </div>

      {/* Task 5 */}
      <div className="card">
        <h2>Task 5: Working with Object</h2>
        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
        <button
          onClick={() =>
            setUser({ ...user, name: user.name === "Monib" ? "Rahim" : "Monib" })
          }
        >
          Change Name
        </button>
      </div>

      {/* Task 6 */}
      <div className="card">
        <h2>Task 6: useEffect</h2>
        <p>Welcome to React</p>
      </div>
    </div>
  );
}

export default App;
