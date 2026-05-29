import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Team from "./components/Team";
import Features from "./components/Features";
import Footer from "./components/Footer";


function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050014] text-white">

      {/* Background Image */}
      <img
        src="/background.png"
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />

      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar />
        <Home />
        <Features />
        <Team />
        <Footer />
      </div>
    </div>
  );
}

export default App;