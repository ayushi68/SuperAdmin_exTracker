import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { useState } from "react";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const handleVerify = () => {
    if (!otp) {
      setOtpError("OTP is required.");
      return;
    }
    setOtpError("");
    navigate("/reset-password");
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-4">Enter OTP</h2>
      <p className="text-gray-500 text-sm mb-6">OTP sent to your email</p>

      <input
        placeholder="Enter OTP"
        className="border rounded w-full p-3 mb-6"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      {otpError && <p className="text-red-500 text-sm mb-4">{otpError}</p>}

      <button onClick={handleVerify} className="w-full bg-[#655BDF] text-white py-3 rounded">
        Verify OTP
      </button>
    </AuthLayout>
  );
};

export default VerifyOtp;

