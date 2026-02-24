import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-black border-b border-green-600 px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-green-500">
        SkillConnect
      </h1>

      <div className="space-x-6">
        <Link to="/dashboard" className="hover:text-green-400">Dashboard</Link>
        <Link to="/jobs" className="hover:text-green-400">Jobs</Link>
        <Link to="/assessments" className="hover:text-green-400">Assessments</Link>
        <Link to="/certificates" className="hover:text-green-400">Certificates</Link>
        <Link to="/" className="text-red-400">Logout</Link>
      </div>
    </div>
  );
}