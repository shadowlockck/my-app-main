import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mockTournaments } from "../services/mockData";

export default function TournamentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, USER_ROLES } = useAuth();
  const [tournament, setTournament] = useState(null);

  useEffect(() => {
    const found = mockTournaments.find((t) => t.id === Number(id));
    setTournament(found || null);
  }, [id]);

  if (!tournament) {
    return <div className="min-h-screen bg-gray-100 flex items-center justify-center">Loading...</div>;
  }

  const isJuryOrAdmin = user?.role === USER_ROLES.JURY || user?.role === USER_ROLES.ADMIN;
  const showLeaderboard = tournament.status === "finished" || tournament.status === "evaluation";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 flex justify-center px-4 sm:px-[16px] py-6 sm:py-8 md:py-[32px]">
        <div className="w-full max-w-[900px] bg-white rounded-2xl md:rounded-[20px] shadow-sm overflow-hidden">

          {/* COVER */}
          <div className="w-full h-32 sm:h-40 md:h-[200px] relative">
            <img src={tournament.cover} alt={tournament.title} className="w-full h-full object-cover bg-gray-200" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h1 className="text-white text-base sm:text-lg md:text-[20px] font-semibold px-4 text-center">{tournament.title}</h1>
            </div>
          </div>

          <div className="px-4 sm:px-6 md:px-[28px] py-4 sm:py-6 md:py-[24px] flex flex-col md:flex-row gap-4 md:gap-[24px]">

            {/* LEFT */}
            <div className="flex-1 flex flex-col gap-4 sm:gap-5 md:gap-[20px]">

              {/* Description */}
              <section>
                <h2 className="text-sm sm:text-base md:text-[15px] font-semibold mb-2 sm:mb-[10px]">Description</h2>
                <p className="text-gray-600 leading-relaxed md:leading-[1.7] text-xs sm:text-sm md:text-[13px]">{tournament.description}</p>
              </section>

              {/* Dates */}
              <div className="border border-gray-200 rounded-xl md:rounded-[12px] p-4 sm:p-5 md:p-[20px] flex items-center justify-around gap-2">
                <div className="text-center">
                  <p className="text-sm sm:text-base md:text-[16px] font-semibold">{tournament.startDate}</p>
                  <p className="text-gray-400 text-xs sm:text-[13px]">{tournament.startTime}</p>
                </div>
                <span className="text-gray-400 text-lg sm:text-xl md:text-[20px]">→</span>
                <div className="text-center">
                  <p className="text-sm sm:text-base md:text-[16px] font-semibold">{tournament.endDate}</p>
                  <p className="text-gray-400 text-xs sm:text-[13px]">{tournament.endTime}</p>
                </div>
              </div>

              {/* Languages */}
              <section>
                <h2 className="text-sm sm:text-base md:text-[15px] font-semibold mb-2 sm:mb-[10px]">Allowed Programming Languages</h2>
                <div className="flex gap-2 sm:gap-[10px] flex-wrap">
                  {tournament.languages.map((lang) => (
                    <div
                      key={lang.key}
                      className="w-10 h-10 sm:w-12 sm:h-12 md:w-[52px] md:h-[52px] border border-gray-200 rounded-lg sm:rounded-[10px] flex items-center justify-center"
                      title={lang.label}
                    >
                      <img src={lang.icon} alt={lang.label} className="w-6 h-6 sm:w-7 sm:h-7 md:w-[30px] md:h-[30px]" />
                    </div>
                  ))}
                </div>
              </section>

              {/* Sprints */}
              <section>
                <h2 className="text-sm sm:text-base md:text-[15px] font-semibold mb-2 sm:mb-[10px]">Sprints</h2>
                {tournament.sprints.length === 0 ? (
                  <p className="text-gray-400 text-xs sm:text-[13px]">Немає спринтів</p>
                ) : (
                  <div className="flex flex-col gap-2 sm:gap-[8px]">
                    {tournament.sprints.map((sprint) => (
                      <div key={sprint.id} className="border border-gray-200 rounded-lg sm:rounded-[10px] p-3 sm:p-[12px]">
                        <p className="font-medium text-xs sm:text-[13px]">{sprint.title}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {tournament.status === "finished" || tournament.status === "evaluation" ? (
                  <button
                    onClick={() => navigate(`/tournament/${id}/leaderboard`)}
                    className="w-fit h-10 sm:h-11 md:h-[44px] px-6 sm:px-8 md:px-[32px] bg-gray-800 text-white rounded-full text-sm md:text-[14px] font-medium hover:bg-gray-900 transition"
                  >
                    View Results
                  </button>
                ) : tournament.status === "running" ? (
                  <button
                    className="w-fit h-10 sm:h-11 md:h-[44px] px-6 sm:px-8 md:px-[32px] border border-gray-200 rounded-full text-sm md:text-[14px] font-medium bg-gray-50"
                  >
                    In Progress
                  </button>
                ) : tournament.status === "registration" && (
                  <button
                    onClick={() => navigate(`/tournament/${id}/create-team`)} 
                    className="w-fit h-10 sm:h-11 md:h-[44px] px-6 sm:px-8 md:px-[32px] bg-primary rounded-full text-sm md:text-[14px] font-medium hover:bg-primary-hover transition"
                  >
                    Join the tournament
                  </button>
                )}
                
                {showLeaderboard && (
                  <button
                    onClick={() => navigate(`/tournament/${id}/leaderboard`)} 
                    className="w-fit h-10 sm:h-11 md:h-[44px] px-6 sm:px-8 md:px-[32px] border border-gray-200 rounded-full text-sm md:text-[14px] font-medium hover:bg-gray-50 transition"
                  >
                    Leaderboard
                  </button>
                )}
                
                {isJuryOrAdmin && tournament.status === "evaluation" && (
                  <button
                    onClick={() => navigate(`/tournament/${id}/review`)} 
                    className="w-fit h-10 sm:h-11 md:h-[44px] px-6 sm:px-8 md:px-[32px] border border-purple-300 text-purple-600 rounded-full text-sm md:text-[14px] font-medium hover:bg-purple-50 transition"
                  >
                    Оцінювання
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="w-full md:w-[160px] flex-shrink-0 flex flex-col sm:flex-row md:flex-col gap-4 sm:gap-6 md:gap-[20px]">

              {/* Jury */}
              <section className="flex-1">
                <h2 className="text-xs sm:text-[13px] font-semibold mb-3 sm:mb-[12px]">Jury</h2>
                <div className="flex sm:flex-col gap-3 sm:gap-4 md:gap-[16px]">
                  {tournament.jury.map((member) => (
                    <div key={member.id} className="flex sm:flex-col items-center sm:items-center text-center gap-2 sm:gap-[6px]">
                      <img src={member.avatar} alt={member.name} className="w-10 h-10 sm:w-12 sm:h-12 md:w-[56px] md:h-[56px] rounded-full object-cover bg-gray-200" />
                      <p className="font-semibold text-xs sm:text-[12px]">{member.name}</p>
                      <p className="text-gray-400 text-[10px] sm:text-[11px] leading-relaxed hidden sm:block">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Teams Count */}
              <section className="text-center sm:text-left">
                <p className="text-xs sm:text-[13px] font-semibold text-gray-500 mb-1 sm:mb-[4px]">Teams Count</p>
                <p className="text-sm sm:text-base md:text-[16px] font-bold">{tournament.teamsCount}/{tournament.teamsMax}</p>
              </section>

              {/* Sponsors */}
              <section>
                <p className="text-xs sm:text-[13px] font-semibold mb-2 sm:mb-[8px]">SPONSORS</p>
                <div className="flex flex-wrap gap-1 sm:gap-[6px]">
                  {tournament.sponsors.map((sponsor, i) => (
                    <span key={i} className="border border-gray-200 rounded sm:rounded-[6px] px-2 py-1 sm:px-[8px] sm:py-[3px] text-[10px] sm:text-[11px] text-gray-500">
                      {sponsor}
                    </span>
                  ))}
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}