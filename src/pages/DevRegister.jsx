import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormInput, Toast } from "../components/common";
import { useAuth } from "../context/AuthContext";
import { validateEmail, validatePassword, validateUsername } from "../utils/validation";

export default function DevRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!form.username.trim()) {
      newErrors.username = "Введіть ім'я користувача";
    } else if (!validateUsername(form.username)) {
      newErrors.username = "Ім'я має бути від 3 до 30 символів";
    }
    
    if (!form.email.trim()) {
      newErrors.email = "Введіть email";
    } else if (!validateEmail(form.email)) {
      newErrors.email = "Введіть коректний email";
    }
    
    if (!form.password) {
      newErrors.password = "Введіть пароль";
    } else if (!validatePassword(form.password)) {
      newErrors.password = "Пароль має бути мінімум 8 символів";
    }
    
    if (!form.acceptTerms) {
      newErrors.acceptTerms = "Потрібно прийняти умови";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setLoading(true);
    
    try {
      // TODO: Replace with actual API call
      // const response = await authService.register(form);
      // login(response.user);
      
      // Mock registration for now
      await new Promise((resolve) => setTimeout(resolve, 1000));
      login({ id: 1, email: form.email, name: form.username });
      setToast({ message: "Реєстрація успішна!", type: "success" });
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setToast({ message: err.message || "Помилка реєстрації. Спробуйте ще раз.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-white flex items-center justify-center p-4 md:p-8">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-6 md:p-8"
      >
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          Створити обліковий запис
        </h2>

        <div className="flex flex-col gap-5 mb-6">
          <FormInput
            type="text"
            name="username"
            label="Ім'я користувача"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
            required
          />

          <FormInput
            type="email"
            name="email"
            label="Email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <FormInput
            type="password"
            name="password"
            label="Пароль"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            required
          />
        </div>

        {/* Checkboxes */}
        <div className="flex flex-col gap-3 mb-6">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={form.acceptTerms}
              onChange={handleChange}
              className="mt-1 h-4 w-4 cursor-pointer rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-gray-600">
              Я приймаю{" "}
              <a href="#" className="text-primary hover:underline">
                умови та положення
              </a>
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="text-xs text-red-400">{errors.acceptTerms}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-primary rounded-full text-sm font-medium 
              hover:bg-primary-hover transition disabled:opacity-60 disabled:cursor-not-allowed
              flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Завантаження...
              </>
            ) : "Створити обліковий запис"}
          </button>

          <div className="relative flex items-center justify-center my-2">
            <div className="border-t border-gray-200 w-full" />
            <span className="absolute bg-white px-3 text-xs text-gray-400">або</span>
          </div>

          <Link
            to="/login"
            className="w-full h-11 rounded-full text-sm text-center border border-gray-200 
              hover:bg-gray-50 transition flex items-center justify-center"
          >
            Увійти в існуючий акаунт
          </Link>
        </div>
      </form>
    </div>
  );
}
