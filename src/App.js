import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Assessments from "./pages/Assessments";
import Certificates from "./pages/Certificates";
import Organization from "./pages/Organization";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/assessments" element={<Assessments />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/organization" element={<Organization />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;