import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <div className="bg-gray-900 p-10 rounded-2xl w-96 shadow-xl border border-green-600">
        <h2 className="text-3xl font-bold text-green-500 text-center mb-6">
          Register
        </h2>

        <input
          className="w-full p-3 bg-black border border-green-600 rounded mb-4 text-white"
          placeholder="Email"
        />

        <input
          type="password"
          className="w-full p-3 bg-black border border-green-600 rounded mb-6 text-white"
          placeholder="Password"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-600 hover:bg-green-500 p-3 rounded font-semibold transition"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}