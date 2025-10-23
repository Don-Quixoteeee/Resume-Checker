
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Review from "./pages/Review";
import Upload from "./pages/Upload";
import NotFound from "./pages/NotFound";
import "./index.css";

function App() {
  return (
    <Router>
      <header>
        <nav className="navbar">
          <Link to="/" className="nav-logo">Resume Checker</Link>
          <ul className="nav-links">
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/upload">Upload</Link></li>
            <li><Link to="/review">Review</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/review" element={<Review />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer>
        <p className="muted">&copy; {new Date().getFullYear()} Resume Checker. All rights reserved.</p>
      </footer>
    </Router>
  );
}

export default App;
