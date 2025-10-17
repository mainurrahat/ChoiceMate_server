// import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import BlockGraph from "./components/BlockGraph";

function App() {
  return (
    <div className="w-full h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="w-full bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Block Graph Challenge</h1>
        <Link to="/" className="hover:underline">
          Home
        </Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<BlockGraph />} />
      </Routes>
    </div>
  );
}

export default App;
