import { useState } from "react";
import { mockUsers } from "../services/mockData";

export default function CreateTournamentPage() {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: today,
    startTime: "15:00",
    endDate: "",
    endTime: "15:00",
    maxTeams: 40,
    maxMembers: 10,
    problems: 6,
  });

  const [errors, setErrors] = useState({});

  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  const [invitedAdmins, setInvitedAdmins] = useState([]);
  const [invitedJury, setInvitedJury] = useState([]);

  const [banner, setBanner] = useState(null);

  const validate = () => {
    const newErrors = {};
    
    if (!form.name.trim()) newErrors.name = "Введіть назву";
    if (form.name.length < 3) newErrors.name = "Мінімум 3 символи";
    
    if (!form.description.trim()) newErrors.description = "Введіть опис";
    
    if (!form.startDate) newErrors.startDate = "Оберіть дату початку";
    if (!form.endDate) newErrors.endDate = "Оберіть дату закінчення";
    
    if (form.startDate && form.startDate < today) {
      newErrors.startDate = "Дата не може бути в минулому";
    }
    
    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      newErrors.endDate = "Кінець не може бути раніше початку";
    }
    
    if (form.maxTeams < 2) newErrors.maxTeams = "Мінімум 2 команди";
    if (form.maxTeams > 100) newErrors.maxTeams = "Максимум 100";
    
    if (form.maxMembers < 1) newErrors.maxMembers = "Мінімум 1 учасник";
    if (form.maxMembers > 50) newErrors.maxMembers = "Максимум 50";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("Create tournament:", form);
  };

  const handleSearch = (value) => {
    setQuery(value);
    if (!value.trim()) {
      setUsers([]);
      return;
    }
    const filtered = mockUsers.filter(
      (user) =>
        user.username.toLowerCase().includes(value.toLowerCase()) &&
        !invitedAdmins.find((u) => u.id === user.id) &&
        !invitedJury.find((u) => u.id === user.id)
    );
    setUsers(filtered);
  };

  const handleInvite = (user, role) => {
    if (role === "admin") {
      if (!invitedAdmins.find((u) => u.id === user.id)) {
        setInvitedAdmins([...invitedAdmins, user]);
      }
    }

    if (role === "jury") {
      if (!invitedJury.find((u) => u.id === user.id)) {
        setInvitedJury([...invitedJury, user]);
      }
    }

    setUsers(users.filter((u) => u.id !== user.id));
  };

  const handleRemove = (id, role) => {
    let removedUser;

    if (role === "admin") {
      removedUser = invitedAdmins.find((u) => u.id === id);
      setInvitedAdmins(invitedAdmins.filter((u) => u.id !== id));
    }

    if (role === "jury") {
      removedUser = invitedJury.find((u) => u.id === id);
      setInvitedJury(invitedJury.filter((u) => u.id !== id));
    }

    if (removedUser) {
      setUsers(
        [...users, removedUser].sort((a, b) =>
          a.username.localeCompare(b.username)
        )
      );
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#efefef]">

      <div className="p-[15px] sm:p-[20px] lg:p-[30px] flex flex-col gap-[20px] max-w-[1200px] mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px]">

          <div className="lg:col-span-2 bg-white border rounded-[20px] p-[20px] flex flex-col gap-[15px]">

            <div>
              <p className="text-[13px] mb-[5px]">Tournament name</p>
              <input
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Enter tournament name"
                className={`w-full border rounded-[10px] px-[15px] py-[10px] text-[13px] outline-none ${errors.name ? "border-red-500" : ""}`}
              />
              {errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name}</p>}
            </div>

            <div>
              <p className="text-[13px] mb-[5px]">Description</p>
              <textarea 
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                maxLength={200} 
                className={`w-full border rounded-[10px] px-[15px] py-[10px] text-[13px] h-[90px] outline-none ${errors.description ? "border-red-500" : ""}`} 
              />
              {errors.description && <p className="text-red-500 text-[11px] mt-1">{errors.description}</p>}
            </div>

            <div>
              <p className="text-[13px] mb-[5px]">Upload banner</p>

              <label className="w-full h-[120px] border rounded-[10px] flex items-center justify-center cursor-pointer overflow-hidden">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setBanner(URL.createObjectURL(file));
                    }
                  }}
                />

                {banner ? (
                  <img
                    src={banner}
                    alt="banner"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[12px] text-gray-400">
                    Click to upload banner
                  </span>
                )}
              </label>
            </div>

          </div>

          <div className="flex flex-col gap-[20px]">

            <div className="bg-white border rounded-[20px] p-[20px] flex flex-col gap-[15px]">

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-[5px]">
                <p className="text-[13px]">Start Date</p>
                <input
                  type="date"
                  value={form.startDate}
                  min={today}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                  className={`border rounded-full px-[10px] py-[5px] text-[12px] ${errors.startDate ? "border-red-500" : ""}`}
                />
              </div>
              {errors.startDate && <p className="text-red-500 text-[11px]">{errors.startDate}</p>}

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-[5px]">
                <p className="text-[13px]">Start Time</p>
                <input
                  type="time"
                  value={form.startTime}
                  onChange={(e) => handleChange("startTime", e.target.value)}
                  className="border rounded-full px-[10px] py-[5px] text-[12px]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-[5px]">
                <p className="text-[13px]">End Date</p>
                <input
                  type="date"
                  value={form.endDate}
                  min={form.startDate || today}
                  onChange={(e) => handleChange("endDate", e.target.value)}
                  className={`border rounded-full px-[10px] py-[5px] text-[12px] ${errors.endDate ? "border-red-500" : ""}`}
                />
              </div>
              {errors.endDate && <p className="text-red-500 text-[11px]">{errors.endDate}</p>}

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-[5px]">
                <p className="text-[13px]">End Time</p>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => handleChange("endTime", e.target.value)}
                  className="border rounded-full px-[10px] py-[5px] text-[12px]"
                />
              </div>

            </div>

            <div className="bg-white border rounded-[20px] p-[20px] flex flex-col gap-[15px]">

              <p className="text-[13px] font-medium">Languages</p>

              <div className="grid grid-cols-2 gap-[10px] text-[12px]">
                {["Python", "JavaScript", "C++", "Django", "Java", "PHP"].map((lang) => (
                  <label key={lang} className="flex items-center gap-[6px]">
                    <input type="checkbox" />
                    {lang}
                  </label>
                ))}

                <label className="flex items-center gap-[6px] col-span-2">
                  <input type="checkbox" />
                  Free choice
                </label>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-[12px]">Max Teams (2-100)</p>
                <input 
                  type="number" 
                  min={2}
                  max={100}
                  value={form.maxTeams}
                  onChange={(e) => handleChange("maxTeams", Number(e.target.value))}
                  className={`w-[80px] border rounded-full px-[10px] py-[5px] text-[12px] ${errors.maxTeams ? "border-red-500" : ""}`}
                />
              </div>
              {errors.maxTeams && <p className="text-red-500 text-[11px]">{errors.maxTeams}</p>}

              <div className="flex justify-between items-center">
                <p className="text-[12px]">Max Members (1-50)</p>
                <input 
                  type="number" 
                  min={1}
                  max={50}
                  value={form.maxMembers}
                  onChange={(e) => handleChange("maxMembers", Number(e.target.value))}
                  className={`w-[80px] border rounded-full px-[10px] py-[5px] text-[12px] ${errors.maxMembers ? "border-red-500" : ""}`}
                />
              </div>
              {errors.maxMembers && <p className="text-red-500 text-[11px]">{errors.maxMembers}</p>}

              <div className="flex justify-between items-center">
                <p className="text-[12px]">Number of problems</p>
                <select 
                  value={form.problems}
                  onChange={(e) => handleChange("problems", Number(e.target.value))}
                  className="border rounded-full px-[10px] py-[5px] text-[12px]"
                >
                  <option value={6}>6</option>
                  <option value={8}>8</option>
                  <option value={10}>10</option>
                </select>
              </div>

            </div>

          </div>
        </div>

        <div className="bg-white border rounded-[15px] p-[15px] flex flex-col gap-[15px]">

          <input
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Name member"
            className="w-full border rounded-[10px] px-[15px] py-[10px] text-[13px]"
          />

          <div className="flex flex-col gap-[10px]">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[10px] border rounded-[10px] p-[10px]"
              >
                <div className="flex items-center gap-[10px]">
                  <div className="w-[40px] h-[40px] rounded-full bg-gray-300"></div>

                  <div>
                    <p className="text-[13px]">{user.username}</p>
                    <p className="text-[11px] text-gray-500">{user.bio}</p>
                  </div>
                </div>

                <div className="flex gap-[5px]">
                  <button
                    onClick={() => handleInvite(user, "admin")}
                    className="text-[11px] border px-[10px] py-[5px] rounded bg-blue-100"
                  >
                    Invite Admin
                  </button>

                  <button
                    onClick={() => handleInvite(user, "jury")}
                    className="text-[11px] border px-[10px] py-[5px] rounded bg-green-100"
                  >
                    Invite Jury
                  </button>
                </div>
              </div>
            ))}

            {users.length === 0 && (
              <p className="text-[12px] text-gray-400 text-center">
                No users found
              </p>
            )}
          </div>

          <div className="border rounded-[10px] p-[10px]">
            <p className="text-[12px] mb-[8px] text-gray-500">
              Admins ({invitedAdmins.length})
            </p>

            <div className="flex flex-wrap gap-[8px]">
              {invitedAdmins.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-[5px] bg-blue-200 px-[10px] py-[5px] rounded-full text-[11px]"
                >
                  {user.username}
                  <button onClick={() => handleRemove(user.id, "admin")}>
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border rounded-[10px] p-[10px]">
            <p className="text-[12px] mb-[8px] text-gray-500">
              Jury ({invitedJury.length})
            </p>

            <div className="flex flex-wrap gap-[8px]">
              {invitedJury.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-[5px] bg-green-200 px-[10px] py-[5px] rounded-full text-[11px]"
                >
                  {user.username}
                  <button onClick={() => handleRemove(user.id, "jury")}>
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row gap-[10px] sm:justify-between mt-[10px]">
          <button className="w-full sm:w-auto px-[30px] py-[10px] border rounded-full text-[13px]">
            Cancel
          </button>

          <button onClick={handleSubmit} className="w-full sm:w-auto px-[40px] py-[12px] bg-primary rounded-full text-[14px] font-medium">
            Create tournament
          </button>
        </div>

      </div>
    </div>
  );
}