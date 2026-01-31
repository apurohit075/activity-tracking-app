import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { Header } from "./componet/Header";
import Activity from "./Activity";
import { Typing } from "./componet/Typing";
import SpeedDial from "./componet/SpeedDail";

import MultilineTextFields from "./pages/Create";
import { Desbod } from "./pages/Desbod";
import { Home } from "./pages/Home";
function App() {
  return (
    <div className="App">
      <div className="pro">
        <div className="active">
          <Activity />
        </div>
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/c" element={<MultilineTextFields />} />
            <Route path="/d" element={<Desbod />} />
          </Routes>
        </div>

        <SpeedDial />
      </div>
    </div>
  );
}

export default App;
