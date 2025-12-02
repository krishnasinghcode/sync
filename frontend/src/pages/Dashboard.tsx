import { useState, useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
  const [todos, setTodos] = useState([]);

  const handleFetchTodo = async () => {
    try {
      const res = await axios.get("http://localhost:3000/todo");
      setTodos(res.data);
    } catch (err) {
      console.error("Failed to fetch todos", err);
    }
  };

  useEffect(() => {
    handleFetchTodo();
  }, []);

  return (
    <div>
      <h1>Todos</h1>
      {todos.length > 0 ? (
        todos.map((todo) => (
          <li key={todo._id}>{todo.text}</li>
        ))
      ) : (
        <p>No Todos found</p>
      )}
    </div>
  );
};

export default Dashboard;
