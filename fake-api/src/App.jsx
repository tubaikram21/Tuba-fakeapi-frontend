
import React, { useState } from "react";
import File1 from "./Components/File1";
import Navbar from "./Components/Navbar";
import "./App.css";
import "./Components/Styles/file1.css";
import "./Components/Styles/footer.css";
import Footer from "./Components/Footer";
import Login from "./Components/Login";
import './Components/Styles/login.css'
import { Routes, Route } from "react-router-dom";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route
          path="/"
          element={<File1 search={search} />}
        />

        <Route
          path="/login"
          element={<Login />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
