import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockProfile } from "../services/mockData";

const TABS = [
  { key: "asAdmin",       label: "As admin" },
  { key: "asJury",        label: "As jury" },
  { key: "asParticipant", label: "As participant" },
  { key: "myTeam",        label: "My team" },
];

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("asAdmin");
  const [user, setUser] = useState(null);

  useEffect(() => {
    // TODO: fetch user by id from API
    // For now, load mock data regardless of id
    setUser(mockProfile);
  }, []);

  if (!user) {
    return <div className="min-h-screen bg-gray-100 flex items-center justify-center">Завантаження...</div>;
  }

  // TODO: check if current user is owner
  const isOwner = true;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 flex items-start justify-center py-6 sm:py-8 md:py-[32px] px-4 sm:px-[16px]">
        <div className="w-full max-w-[800px] bg-white rounded-2xl md:rounded-[20px] overflow-hidden shadow-sm">

          {/* COVER */}
          <div className="w-full h-28 sm:h-36 md:h-[160px] relative">
            <img src={user.cover} alt="cover" className="w-full h-full object-cover bg-gray-200" />
          </div>

          {/* AVATAR */}
          <div className="px-4 sm:px-6 md:px-[28px]">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-[110px] md:h-[110px] mt-[-40px] sm:mt-[-50px] md:mt-[-55px] mb-4 sm:mb-[12px]">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full rounded-full object-cover border-4 border-white bg-gray-200 shadow"
              />
            </div>

            {/* Name + Bio row */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-[40px] items-start mb-4 sm:mb-[16px]">
              <div className="flex-1 w-full">
                <h1 className="text-lg sm:text-xl md:text-[22px] font-bold mb-3 sm:mb-[12px]">{user.name}</h1>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 sm:gap-[8px] mb-3 sm:mb-[16px]">
                  {user.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="border border-gray-200 rounded-full px-3 sm:px-[14px] py-1 sm:py-[4px] text-xs sm:text-[12px] text-gray-700"
                    >
                      {skill}
                    </span>
                  ))}
                  <span className="border border-gray-200 rounded-full px-2 sm:px-[12px] py-1 sm:py-[4px] text-xs sm:text-[12px] text-gray-400 cursor-pointer hover:border-primary transition">
                    +
                  </span>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-2 sm:gap-[8px] flex-wrap">
                  {TABS.map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`h-8 sm:h-[32px] px-3 sm:px-4 md:px-[16px] rounded-full text-xs sm:text-[13px] font-medium transition ${
                        activeTab === tab.key
                          ? "bg-primary"
                          : "border border-gray-200 text-gray-600 hover:border-primary"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}

                  {/* Settings gear — тільки власнику */}
                  {isOwner && (
                    <button
                      onClick={() => navigate("/settings/profile")}
                      className="ml-1 sm:ml-[4px] w-8 sm:w-[32px] h-8 sm:h-[32px] flex items-center justify-center rounded-full border border-gray-200 hover:border-primary hover:bg-[#fffbeb] transition"
                      title="Налаштування профілю"
                    >
                      ⚙️
                    </button>
                  )}
                </div>
              </div>

              {/* Bio */}
              <div className="w-full sm:w-[200px] md:w-[260px] flex-shrink-0">
                <p className="text-xs sm:text-[13px] font-semibold mb-1 sm:mb-[6px]">Bio</p>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed md:leading-[1.6]">{user.bio}</p>
              </div>
            </div>

            <hr className="border-gray-200 mb-4 sm:mb-[20px]" />

            {/* Tab content */}
            <div className="pb-6 sm:pb-[24px]">
              {user.tournaments[activeTab].length === 0 ? (
                <p className="text-xs sm:text-[13px] text-gray-400">Немає записів</p>
              ) : (
                <div className="flex flex-col gap-2 sm:gap-[8px]">
                  {user.tournaments[activeTab].map((item) => (
                    <div
                      key={item.id}
                      className="border border-gray-200 rounded-lg sm:rounded-[10px] px-4 sm:px-[16px] py-2 sm:py-[10px] text-xs sm:text-[13px] text-gray-700 hover:border-primary transition cursor-pointer"
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}