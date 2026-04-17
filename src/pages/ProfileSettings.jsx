import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ─── Sidebar ───────────────────────────────────────────────────────────────
function Sidebar() {
  const links = [
    { to: "/settings/profile",    label: "Basic profile" },
    { to: "/settings/skills",     label: "Skills / Tags" },
    { to: "/settings/appearance", label: "Appearance" },
    { to: "/settings/account",    label: "Account" },
  ];

  return (
    <div className="w-full md:w-[200px] flex-shrink-0">
      <div className="hidden md:flex items-center gap-[10px] mb-[24px]">
        <img src="/avatar.svg" alt="avatar" className="w-[36px] h-[36px] rounded-full object-cover bg-gray-200" />
        <span className="text-[13px] font-semibold">UserName</span>
      </div>

      <nav className="flex md:flex-col gap-1 md:gap-[2px] overflow-x-auto pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `px-3 md:px-[12px] py-2 md:py-[8px] rounded-lg md:rounded-[8px] text-xs sm:text-[13px] transition whitespace-nowrap ${
                isActive ? "bg-primary font-medium" : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

// ─── Layout ────────────────────────────────────────────────────────────────
function Layout({ title, children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 flex justify-center px-4 sm:px-[16px] py-6 sm:py-8 md:py-[32px]">
        <div className={`w-full max-w-[900px] bg-white rounded-2xl md:rounded-[20px] shadow-sm px-4 sm:px-6 md:px-[32px] py-5 sm:py-6 md:py-[28px] flex flex-col md:flex-row gap-5 md:gap-[40px]`}>
          <Sidebar />
          <div className="flex-1 min-w-0">
            <p className="text-[12px] text-gray-400 mb-3 sm:mb-[16px]">{title}</p>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Helpers ───────────────────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div>
      <p className="text-[12px] text-gray-500 mb-[6px]">{label}</p>
      {children}
    </div>
  );
}

function SaveButton() {
  return (
    <button className="mt-[24px] h-[40px] px-[28px] bg-primary rounded-[25px] text-[14px] font-medium hover:bg-primary-hover transition">
      Зберегти
    </button>
  );
}

// ─── Profile ───────────────────────────────────────────────────────────────
export function ProfileSettings() {
  const [name, setName]     = useState("User Name");
  const [bio, setBio]       = useState("");
  const [avatar, setAvatar] = useState("/avatar.svg");

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  // TODO: PUT /api/user/profile  { name, bio, avatar }

  return (
    <Layout title="Setting profile (public profile)">
      <h2 className="text-sm sm:text-[15px] font-semibold mb-4 sm:mb-[20px]">Public profile</h2>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-[40px]">
        <div className="flex-1 flex flex-col gap-3 sm:gap-[16px]">
          <Field label="Ім'я користувача">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-200 rounded-lg sm:rounded-[8px] px-3 sm:px-[12px] py-2 sm:py-[8px] text-sm sm:text-[13px] focus:outline-none focus:border-primary"
            />
          </Field>

          <Field label="Bio">
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full border border-gray-200 rounded-lg sm:rounded-[8px] px-3 sm:px-[12px] py-2 sm:py-[8px] text-sm sm:text-[13px] focus:outline-none focus:border-primary resize-none"
            />
          </Field>
        </div>

        <div className="flex flex-col items-center gap-2 sm:gap-[10px]">
          <img src={avatar} alt="avatar" className="w-16 h-16 sm:w-[80px] sm:h-[80px] rounded-full object-cover bg-gray-200" />
          <label className="text-xs sm:text-[12px] text-primary cursor-pointer hover:underline">
            Змінити фото
            <input type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
          </label>
        </div>
      </div>

      <SaveButton />
    </Layout>
  );
}

// ─── Skills / Tags ─────────────────────────────────────────────────────────
const ALL_TAGS = ["Python", "Django", "JavaScript", "React", "Node", "Vue", "C++", "Go", "Rust", "TypeScript"];

export function SkillsSettings() {
  const [selected, setSelected] = useState(["Python", "Django", "JavaScript", "React", "Node", "Vue"]);

  const toggle = (tag) => {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // TODO: PUT /api/user/skills  { skills: selected }

  return (
    <Layout title="Skills / Tags">
      <h2 className="text-sm sm:text-[15px] font-semibold mb-1 sm:mb-[6px]">Skills / Tags</h2>
      <p className="text-xs sm:text-[12px] text-gray-400 mb-4 sm:mb-[20px]">Обери теги</p>

      <div className="flex flex-wrap gap-2 sm:gap-[8px] mb-4 sm:mb-[20px]">
        {selected.map((tag) => (
          <span
            key={tag}
            onClick={() => toggle(tag)}
            className="flex items-center gap-1 sm:gap-[6px] bg-primary text-xs sm:text-[12px] font-medium px-3 sm:px-[12px] py-1 sm:py-[5px] rounded-full cursor-pointer"
          >
            {tag} <span className="text-[10px]">✕</span>
          </span>
        ))}
      </div>

      <hr className="border-gray-200 mb-3 sm:mb-[16px]" />

      <div className="flex flex-wrap gap-2 sm:gap-[8px]">
        {ALL_TAGS.filter((t) => !selected.includes(t)).map((tag, i) => (
          <span
            key={i}
            onClick={() => toggle(tag)}
            className="border border-gray-200 text-xs sm:text-[12px] px-3 sm:px-[12px] py-1 sm:py-[5px] rounded-full cursor-pointer hover:border-primary transition"
          >
            {tag}
          </span>
        ))}
      </div>

      <SaveButton />
    </Layout>
  );
}

// ─── Appearance ────────────────────────────────────────────────────────────
export function AppearanceSettings() {
  const [theme, setTheme] = useState("dark");

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(newTheme);
  };

  return (
    <Layout title="Appearance">
      <h2 className="text-sm sm:text-[15px] font-semibold mb-4 sm:mb-[20px]">Appearance</h2>

      <p className="text-sm sm:text-[13px] text-gray-500 mb-3 sm:mb-[12px]">Theme</p>
      <div className="flex gap-3 sm:gap-[16px]">
        {["light", "dark"].map((t) => (
          <div
            key={t}
            onClick={() => handleThemeChange(t)}
            className={`cursor-pointer rounded-xl sm:rounded-[12px] border-2 overflow-hidden transition flex-1 ${
              theme === t ? "border-primary" : "border-gray-200"
            }`}
          >
            <div
              className={`w-full h-20 sm:h-[90px] flex items-center justify-center text-xs sm:text-[12px] font-medium ${
                t === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-800"
              }`}
            >
              {t === "light" ? "☀️ Light" : "🌙 Dark"}
            </div>
          </div>
        ))}
      </div>

      <SaveButton />
    </Layout>
  );
}

// ─── Account ───────────────────────────────────────────────────────────────
export function AccountSettings() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [socials, setSocials]   = useState({ instagram: "", linkedin: "", github: "", tiktok: "" });

  // TODO: PUT /api/user/account  { email, password, socials }
  // TODO: DELETE /api/user/account

  return (
    <Layout title="Account">
      <h2 className="text-sm sm:text-[15px] font-semibold mb-4 sm:mb-[20px]">Account</h2>

      <div className="flex flex-col gap-4 sm:gap-[20px] max-w-full sm:max-w-[400px]">
        <Field label="Change email">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Новий email"
            className="w-full border border-gray-200 rounded-lg sm:rounded-[8px] px-3 sm:px-[12px] py-2 sm:py-[8px] text-sm sm:text-[13px] focus:outline-none focus:border-primary"
          />
          <button className="mt-2 sm:mt-[8px] h-8 sm:h-[34px] px-4 sm:px-[20px] bg-primary rounded-full sm:rounded-[25px] text-xs sm:text-[13px] font-medium hover:bg-primary-hover transition">
            Change
          </button>
        </Field>

        <Field label="Change password">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Новий пароль"
            className="w-full border border-gray-200 rounded-lg sm:rounded-[8px] px-3 sm:px-[12px] py-2 sm:py-[8px] text-sm sm:text-[13px] focus:outline-none focus:border-primary"
          />
          <button className="mt-2 sm:mt-[8px] h-8 sm:h-[34px] px-4 sm:px-[20px] bg-primary rounded-full sm:rounded-[25px] text-xs sm:text-[13px] font-medium hover:bg-primary-hover transition">
            Change
          </button>
        </Field>

        <Field label="Social networks">
          <div className="flex flex-col gap-2 sm:gap-[8px]">
            {Object.keys(socials).map((key) => (
              <input
                key={key}
                placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                value={socials[key]}
                onChange={(e) => setSocials({ ...socials, [key]: e.target.value })}
                className="w-full border border-gray-200 rounded-lg sm:rounded-[8px] px-3 sm:px-[12px] py-2 sm:py-[8px] text-sm sm:text-[13px] focus:outline-none focus:border-primary"
              />
            ))}
          </div>
        </Field>

        <button
          onClick={() => { logout(); navigate("/"); }}
          className="h-10 sm:h-[34px] px-5 sm:px-[20px] border border-gray-300 text-gray-600 rounded-full sm:rounded-[25px] text-sm sm:text-[13px] hover:bg-gray-50 transition"
        >
          Вийти з акаунту
        </button>

        <div className="border border-red-200 rounded-xl sm:rounded-[12px] p-4 sm:p-[16px]">
          <p className="text-xs sm:text-[13px] font-semibold text-red-500 mb-1 sm:mb-[4px]">Delete account</p>
          <p className="text-[11px] sm:text-[12px] text-gray-400 mb-3 sm:mb-[12px]">
            Після видалення акаунту, всі дані будуть втрачені безповоротно.
          </p>
          <button className="h-8 sm:h-[34px] px-4 sm:px-[20px] border border-red-400 text-red-400 rounded-full sm:rounded-[25px] text-xs sm:text-[13px] hover:bg-red-50 transition">
            Delete account
          </button>
        </div>
      </div>
    </Layout>
  );
}