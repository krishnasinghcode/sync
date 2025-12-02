import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Dashboard from "./pages/Dashboard";
import { Habits } from './pages/Habit';
import Login from './pages/Login';
import Todo from './pages/Todo';
export default function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Dashboard/>}></Route>
      </Routes>
      <Routes>
          <Route path="/login" element={<Login/>}></Route>
      </Routes>
      <Routes>
          <Route path="/habit" element={<Habits/>}></Route>
      </Routes>
      <Routes>
          <Route path="/todo" element={<Todo/>}></Route>
      </Routes>
    </Router>
  )
};
