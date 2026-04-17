import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function ResetPasswordVerification() {
  const { state } = useLocation();
  const email = state?.email || "";
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (resendTimer > 0) {
      const t = setTimeout(() => setResendTimer((v) => v - 1), 1000);
      return () => clearTimeout(t);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...code];
    next[index] = value;
    setCode(next);
    setError("");
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0)
      inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...code];
    pasted.split("").forEach((char, i) => { next[i] = char; });
    setCode(next);
    setError("");
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleContinue = async () => {
    if (!code.every((d) => d !== "")) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post("/api/auth/reset-password/verify-code", {
        email,
        code: code.join(""),
      });
      navigate("/reset-password/new-password", { state: { email, code: code.join("") } });
    } catch (err) {
      const message = err.response?.data?.message || "Невірний код. Спробуйте ще раз.";
      setError(message);
      setShake(true);
      setCode(["", "", "", "", "", ""]);
      setTimeout(() => {
        setShake(false);
        inputRefs.current[0]?.focus();
      }, 500);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    setError("");

    try {
      await axios.post("/api/auth/reset-password/resend-code", { email });
      setCode(["", "", "", "", "", ""]);
      setResendTimer(60);
      setCanResend(false);
      inputRefs.current[0]?.focus();
    } catch {
      setError("Не вдалося надіслати код. Спробуйте пізніше.");
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[340px] bg-white rounded-[24px] shadow-md flex flex-col items-center px-[40px] py-[50px]">
        <span className="text-[56px] mb-[20px] select-none">🫣</span>

        <h2 className="text-[18px] font-semibold mb-[6px]">Скидування паролю</h2>
        <p className="text-[13px] text-gray-400 mb-[30px] text-center">
          Введіть код, який ми надіслали на{" "}
          <span className="text-gray-600 font-medium">{email}</span>
        </p>

        {/* OTP Inputs */}
        <div
          className="flex gap-[8px] mb-[12px]"
          style={shake ? { animation: "shake 0.45s ease both" } : {}}
          onPaste={handlePaste}
        >
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              autoFocus={i === 0}
              disabled={loading}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className={`w-[44px] h-[52px] text-center text-[20px] font-semibold rounded-[12px] border focus:outline-none transition-all duration-150 disabled:opacity-50
                ${error
                  ? "border-red-400 bg-red-50"
                  : digit
                    ? "border-primary bg-[#fffbeb]"
                    : "border-gray-200 bg-white"
                }
                focus:border-primary focus:shadow-[0_0_0_3px_rgba(242,201,76,0.2)] focus:scale-[1.07]`}
            />
          ))}
        </div>

        {/* Error */}
        <div className="h-[18px] mb-[14px]">
          {error && (
            <p className="text-[12px] text-red-500 text-center">{error}</p>
          )}
        </div>

        {/* Resend */}
        <div className="mb-[30px] h-[20px] flex items-center">
          {canResend ? (
            <button
              onClick={handleResend}
              className="text-[13px] text-primary font-medium hover:underline"
            >
              Надіслати знову
            </button>
          ) : (
            <span className="text-[13px] text-gray-400">
              Не отримали код?{" "}
              <span className="text-gray-500 font-medium">
                Resend ({String(resendTimer).padStart(2, "0")})
              </span>
            </span>
          )}
        </div>

        {/* Continue */}
        <button
          onClick={handleContinue}
          disabled={loading}
          className="w-full h-[44px] bg-primary rounded-[25px] text-[14px] font-medium hover:bg-primary-hover transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Перевірка..." : "Підтвердити"}
        </button>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
}