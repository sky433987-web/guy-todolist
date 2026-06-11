import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    setTodos([...todos, { id: Date.now(), text }]);
    setText("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const editTodo = (id) => {
    const newText = prompt("แก้ไขงาน");
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  return (
    <div style={{ textAlign: "center", background: "#f0f4ff", minHeight: "100vh", padding: 20 }}>
      <h2>Todo List</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="เพิ่มงาน"
      />
      <button onClick={addTodo}>Add</button>

      {todos.map((t) => (
        <div key={t.id}>
          {t.text}
          <button onClick={() => editTodo(t.id)}>Edit</button>
          <button onClick={() => deleteTodo(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}