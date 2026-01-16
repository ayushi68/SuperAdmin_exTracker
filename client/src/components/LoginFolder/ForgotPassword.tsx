import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { useState } from "react";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (email: string) => {
    // Basic email validation regex
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSendOtp = () => {
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    navigate("/verify-otp");
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-4">Forgot Password</h2>
      <p className="text-gray-500 text-sm mb-6">
        Enter registered Super Admin email
      </p>

      <input
        placeholder="email@domain.com"
        className="border rounded w-full p-3 mb-6"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {emailError && <p className="text-red-500 text-sm mb-4">{emailError}</p>}

      <button onClick={handleSendOtp} className="w-full bg-[#655BDF] text-white py-3 rounded">
        Send OTP
      </button>
    </AuthLayout>
  );
};

export default ForgotPassword;

