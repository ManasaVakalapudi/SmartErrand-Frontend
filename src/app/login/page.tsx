"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import backendConnection from "@/lib/backendConnection";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordSrc, setPasswordSrc] = useState("/assets/icons/eye.png");

  const handlePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
    setPasswordSrc(
      showPassword ? "/assets/icons/eye.png" : "/assets/icons/hide.png",
    );
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await backendConnection.post("/auth/login", {
        email,
        password,
      });
      const { token, user } = response.data;
      login(token, user);
      if (user.role === "customer") {
        router.push("/customer/dashboard");
      } else {
        router.push("/helper/dashboard");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center h-screen items-center">
      <form
        className="w-96 h-100 bg-gray-100 shadow-md rounded-lg p-6"
        onSubmit={handleLoginSubmit}
      >
        <h4 className="text-center h-24 flex items-center justify-center text-blue-500 text-xl font-bold">
          Login
        </h4>
        <div className="flex flex-col gap-6">
          <div className="px-2 flex flex-col gap-3">
            <label>Email:</label>
            <div className="relative">
              <input
                className="w-full px-2 pr-10 border-2 border-black-200 bg-gray-100 h-10"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Image
                className="absolute right-2 top-1/2 -translate-y-1/2"
                src="/assets/icons/mail.png"
                alt="Email Icon"
                width={24}
                height={24}
              />
            </div>
          </div>
          <div className="px-2 flex flex-col gap-3">
            <label>Password:</label>
            <div className="relative">
              <input
                className="w-full px-2 border-2 border-black-200 bg-gray-100 h-10"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Image
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                src={passwordSrc}
                alt="Password Icon"
                width={24}
                height={24}
                onClick={handlePasswordVisibility}
              />
            </div>
          </div>
          <div className="px-2">
            <button
              className="w-full bg-blue-500 text-white mt-8 py-2 px-2"
              type="submit"
            >
              Login
            </button>
          </div>
          {error && (
            <p className="px-2 text-sm text-red-500 text-center">{error}</p>
          )}
          <p className="text-center mt-4">
            Don't have an account?{" "}
            <a className="cursor-pointer text-blue-500" href="/signup">
              Sign Up!
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
