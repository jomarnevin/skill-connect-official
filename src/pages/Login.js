import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <div className="bg-gray-900 p-10 rounded-2xl w-96 shadow-xl border border-green-600">
        <h2 className="text-3xl font-bold text-green-500 text-center mb-6">
          Login
        </h2>

        <input
          className="w-full p-3 bg-black border border-green-600 rounded mb-4"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 bg-black border border-green-600 rounded mb-6"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-600 hover:bg-green-500 p-3 rounded font-semibold"
        >
          Login
        </button>
      </div>
    </div>
  );
}