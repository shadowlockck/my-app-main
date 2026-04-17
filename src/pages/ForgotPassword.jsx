import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError("Введіть електронну адресу");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/reset-password/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Помилка. Спробуйте ще раз.");
      }

      navigate("/reset-password/verify", { state: { email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-[340px] bg-white rounded-2xl shadow-md flex flex-col items-center px-6 sm:px-10 py-8 sm:py-12 md:py-[50px]">
        <span className="text-4xl sm:text-5xl md:text-[56px] mb-4 sm:mb-5 select-none">🔑</span>

        <h2 className="text-base sm:text-lg font-semibold mb-1 sm:mb-[6px]">Скидування паролю</h2>
        <p className="text-xs sm:text-sm text-gray-400 mb-6 sm:mb-[30px] text-center px-2">
          Введіть вашу пошту і ми надішлемо код підтвердження
        </p>

        <div className="relative w-full mb-2">
          <input
            type="email"
            required
            placeholder=" "
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            disabled={loading}
            className="peer w-full bg-transparent border-b border-gray-200 py-2 sm:py-[10px] text-sm sm:text-[13px] text-black focus:outline-none focus:border-primary transition disabled:opacity-50"
          />
          <label className="pointer-events-none absolute left-0 top-2 sm:top-[10px] text-sm sm:text-[13px] text-gray-400 transition-all duration-200
            peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm sm:peer-placeholder-shown:top-[10px] sm:peer-placeholder-shown:text-[13px]
            peer-focus:top-[-8px] peer-focus:text-xs sm:peer-focus:text-[11px] peer-focus:text-primary
            peer-[&:not(:placeholder-shown)]:top-[-8px] peer-[&:not(:placeholder-shown)]:text-xs sm:peer-[&:not(:placeholder-shown)]:text-[11px]">
            Електронна адреса
          </label>
        </div>

        <div className="h-4 sm:h-[18px] w-full mb-4 sm:mb-[22px]">
          {error && <p className="text-xs sm:text-[12px] text-red-500">{error}</p>}
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full h-11 sm:h-[44px] bg-primary rounded-full text-sm sm:text-[14px] font-medium hover:bg-primary-hover transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Надсилання..." : "Надіслати код"}
        </button>
      </div>
    </div>
  );
}