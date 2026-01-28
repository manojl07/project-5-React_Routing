import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Cources from "./pages/Cources";
import CourseDetails from "./pages/courseDetails";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Cources />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />

      </Routes>
    </>
  );
};

export default App;
