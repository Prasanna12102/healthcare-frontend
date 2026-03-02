import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!name || !email) {
      alert("Please enter both name and email");
      return;
    }

    // Save to localStorage
    localStorage.setItem("doctorName", name);
    localStorage.setItem("doctorEmail", email);

    // Go to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-muted">
      <div className="w-[400px] bg-card p-8 rounded-xl shadow-lg space-y-6">
        <h2 className="text-2xl font-bold text-center">
          Welcome to MediCore
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-2 border rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-2 border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-accent text-white py-2 rounded-lg font-semibold"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Auth;