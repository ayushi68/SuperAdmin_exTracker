import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { useState } from "react";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("password123");
  const [confirmPassword, setConfirmPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleReset = () => {
    if (!password || !confirmPassword) {
      setError("Both fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    // For now, pass the hardcoded values
    console.log("Password reset successfully with password:", password);
    navigate("/login");
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-4">Reset Password</h2>

      <label className="block mb-1">New Password</label>
      <input
        type="password"
        className="border rounded w-full p-3 mb-4"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <label className="block mb-1">Confirm Password</label>
      <input
        type="password"
        className="border rounded w-full p-3 mb-6"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <button onClick={handleReset} className="w-full bg-[#655BDF] text-white py-3 rounded">
        Reset Password
      </button>
    </AuthLayout>
  );
};

export default ResetPassword;

