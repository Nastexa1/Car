import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./page/Header";
import Home from "./page/Home";
import About from "./page/About";
import Cars from "./page/Cars";
import Services from "./page/Services";
import Contact from "./page/Contact";
import Footer from "./page/Footer";



function App() {
  return (
    <>
    <Header/>
    
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/cars" element={<Cars/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contacts" element={<Contact/>}/>
        <Route path="/footer" element={<Footer/>}/>
       
      </Routes>
      </>
    
  );
}

export default App;
