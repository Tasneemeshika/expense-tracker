import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./home";
import Main1 from "./Main1";
import Registration from "./registration";
import Login from "./login";
function App() {
  return (
    <Router>
      <Routes>
       <Route path="/home" element={<Home />} />
       <Route path="/registration" element={<Registration />} />
        <Route path="/" element={<Main1 />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}
export default App;