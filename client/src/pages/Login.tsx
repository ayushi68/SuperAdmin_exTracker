import { useNavigate } from "react-router-dom";
import AuthLayout from "@/components/LoginFolder/AuthLayout";
import { useLogin } from "@/hooks/use-auth";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { mutate: login, isPending, error } = useLogin();

  const validateEmail = (email: string) => {
    // Basic email validation regex
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = () => {
    let valid = true;
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password is required.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (!valid) {
      return;
    }

    login(
      { email, password },
      {
        onSuccess: () => {
          navigate("/", { replace: true });
        },
      }
    );
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-4 text-center">
        <div>
          <h1 className="text-2xl font-semibold">Signin to Your Account</h1>
          <p className="text-sm text-gray-500">
            Signin to create, discover and connect with the global community
          </p>
        </div>

        <div className="flex flex-col gap-1 text-left">
          <label className="block font-medium">Email</label>
          <input
            className="border rounded w-full p-3"
            placeholder="email@domain.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
        </div>

        <div className="flex flex-col gap-1 text-left">
          <label className="block font-medium">Password</label>
          <input
            type="password"
            className="border rounded w-full p-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // required
          />
          {passwordError && <p className="text-red-500 text-sm">{passwordError}</p>}
        </div>
        {error && (
          <div className="text-red-500 text-sm text-left">
            {error.message || 'An error occurred'}
          </div>
        )}

        <button
          className="w-full bg-[#655BDF] text-white py-3 rounded"
          onClick={handleLogin}
          disabled={isPending}
        >
          {isPending ? 'Signing In...' : 'Sign In'}
      </button>

        <button
          onClick={() => navigate("/forgot-password")}
          className="text-indigo-600 text-sm"
        >
          Forgot password?
        </button>
      </div>
    </AuthLayout>
  );
};

export default Login;