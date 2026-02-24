import { Link } from "react-router-dom";
import logo from "../images/skillconnectlogo.png";

export default function Navbar() {
  return (
    <div className="bg-black border-b border-green-600 px-6 py-4 flex items-center justify-between">

      {/* Left Section: Logo + Name */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="SkillConnect Logo"
          className="h-10 w-auto object-contain"
        />
        <h1 className="text-2xl font-bold text-green-500">
          SkillConnect
        </h1>
      </div>

      {/* Right Section: Navigation Links */}
      <div className="flex items-center gap-6 text-white font-medium">
        <Link to="/dashboard" className="hover:text-green-400 transition">
          Dashboard
        </Link>
        <Link to="/jobs" className="hover:text-green-400 transition">
          Jobs
        </Link>
        <Link to="/assessments" className="hover:text-green-400 transition">
          Assessments
        </Link>
        <Link to="/certificates" className="hover:text-green-400 transition">
          Certificates
        </Link>
        <Link to="/" className="text-red-400 hover:text-red-500 transition">
          Logout
        </Link>
      </div>

    </div>
  );
}