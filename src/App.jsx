import { BrowserRouter, Routes, Route } from "react-router-dom";
import Upload from "./pages/Upload";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Educacao from "./pages/Educacao";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/educacao" element={<Educacao />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;