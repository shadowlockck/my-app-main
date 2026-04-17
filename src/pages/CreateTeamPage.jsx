import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Toast } from "../components/common";
import { mockTeamUsers } from "../services/mockData";

export default function CreateTeamPage() {
  const { id: tournamentId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [teamName, setTeamName] = useState("");
  const [query, setQuery] = useState("");
  const [availableUsers, setAvailableUsers] = useState([]);
  const [invitedMembers, setInvitedMembers] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const captain = {
    id: user?.id || 1,
    username: user?.name || user?.username || "Captain",
    bio: user?.bio || "Team Captain",
  };

  const handleSearch = (value) => {
    setQuery(value);
    if (!value.trim()) {
      setAvailableUsers([]);
      return;
    }
    const filtered = mockTeamUsers.filter(
      (u) =>
        u.username.toLowerCase().includes(value.toLowerCase()) &&
        u.id !== captain.id &&
        !invitedMembers.find((m) => m.id === u.id)
    );
    setAvailableUsers(filtered);
  };

  const handleInvite = (userToInvite) => {
    if (!invitedMembers.find((m) => m.id === userToInvite.id)) {
      setInvitedMembers([...invitedMembers, userToInvite]);
      setAvailableUsers(availableUsers.filter((u) => u.id !== userToInvite.id));
    }
  };

  const handleRemove = (memberId) => {
    const removed = invitedMembers.find((m) => m.id === memberId);
    if (removed) {
      setInvitedMembers(invitedMembers.filter((m) => m.id !== memberId));
      setAvailableUsers([...availableUsers, removed]);
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!teamName.trim()) {
      newErrors.teamName = "Введіть назву команди";
    } else if (teamName.length < 3) {
      newErrors.teamName = "Назва має бути мінімум 3 символи";
    }
    
    if (invitedMembers.length < 1) {
      newErrors.members = "Потрібно мінімум 2 учасники (включаючи капітана)";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      setToast({ message: "Заповніть всі обов'язкові поля", type: "error" });
      return;
    }
    
    setLoading(true);
    
    try {
      // TODO: Replace with actual API call
      // const response = await teamService.create({
      //   tournamentId,
      //   name: teamName,
      //   captainId: captain.id,
      //   members: invitedMembers.map(m => m.id),
      // });
      
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      setToast({ message: "Команда успішно створена!", type: "success" });
      setTimeout(() => navigate(`/tournament/${tournamentId}`), 1500);
    } catch {
      setToast({ message: "Помилка створення команди", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <div className="max-w-lg mx-auto p-4 md:p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-xl md:text-2xl font-bold mb-2">Створити команду</h1>
          <p className="text-sm text-gray-500">Турнір #{tournamentId}</p>
        </div>

        <div className="bg-white rounded-2xl border p-4 md:p-6 flex flex-col gap-5">
          {/* Team Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Назва команди <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => {
                setTeamName(e.target.value);
                if (errors.teamName) setErrors({ ...errors, teamName: "" });
              }}
              placeholder="Наприклад: Code Warriors"
              className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition ${
                errors.teamName
                  ? "border-red-400 focus:border-red-500"
                  : "border-gray-200 focus:border-primary"
              }`}
            />
            {errors.teamName && (
              <p className="text-xs text-red-400 mt-1">{errors.teamName}</p>
            )}
          </div>

          {/* Captain */}
          <div className="border border-gray-100 rounded-xl p-4 bg-gray-50">
            <p className="text-xs text-gray-500 mb-2">Капітан (ви)</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                {captain.username[0].toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-sm">{captain.username}</p>
                <p className="text-xs text-gray-500">{captain.bio}</p>
              </div>
            </div>
          </div>

          {/* Members Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Запросити учасників
            </label>
            
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Пошук за ім'ям..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition"
            />
            
            {/* Available Users */}
            <div className="mt-3 space-y-2 max-h-48 overflow-y-auto">
              {availableUsers.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between border rounded-xl p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                      {u.username[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{u.username}</p>
                      <p className="text-xs text-gray-500">{u.bio}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleInvite(u)}
                    className="text-xs px-3 py-1.5 bg-primary rounded-full hover:bg-primary-hover transition"
                  >
                    + Запросити
                  </button>
                </div>
              ))}
              {availableUsers.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-4">
                  Користувачів не знайдено
                </p>
              )}
            </div>
          </div>

          {/* Invited Members */}
          <div className="border border-gray-100 rounded-xl p-4">
            <p className="text-sm font-medium mb-3">
              Команда ({invitedMembers.length + 1} учасників)
            </p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 bg-primary px-3 py-1.5 rounded-full text-xs font-medium">
                👑 {captain.username}
                <span className="text-[10px] opacity-70">(капітан)</span>
              </span>
              
              {invitedMembers.map((member) => (
                <span
                  key={member.id}
                  className="inline-flex items-center gap-1.5 bg-gray-200 px-3 py-1.5 rounded-full text-xs"
                >
                  {member.username}
                  <button
                    onClick={() => handleRemove(member.id)}
                    className="hover:text-red-500 transition"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
            
            {errors.members && (
              <p className="text-xs text-red-400">{errors.members}</p>
            )}
            {invitedMembers.length < 1 && !errors.members && (
              <p className="text-xs text-gray-400">Запросіть щонайменше 1 учасника</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => navigate(`/tournament/${tournamentId}`)}
              className="w-full sm:w-auto px-6 py-3 border rounded-full text-sm hover:bg-gray-50 transition"
            >
              Скасувати
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full sm:flex-1 px-6 py-3 bg-primary rounded-full text-sm font-medium 
                hover:bg-primary-hover transition disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Створення...
                </>
              ) : "Створити команду"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
