import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import PostJob from "./pages/PostJob";
import JobList from "./pages/JobList";
import Dashboard from "./pages/Dashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/view-jobs" element={<JobList />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employer-dashboard" element={<EmployerDashboard />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
