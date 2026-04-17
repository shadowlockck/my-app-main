import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockLeaderboard, mockTournaments } from "../services/mockData";

const ALLOWED_STATUSES = ["finished", "evaluation"];

const CATEGORIES = ["Frontend", "Backend", "QA", "UX/UI"];

const CATEGORY_COLORS = {
  Frontend: "#f87171",
  Backend: "#fb923c",
  QA: "#fbbf24",
  "UX/UI": "#f9a8d4",
};

function getTotal(scores) {
  return Object.values(scores).reduce((a, b) => a + b, 0);
}

function getRanked() {
  return [...mockLeaderboard]
    .map((t) => ({ ...t, total: getTotal(t.scores) }))
    .sort((a, b) => b.total - a.total);
}

function PieChart({ scores }) {
  const total = getTotal(scores);
  if (total === 0) return null;

  const entries = Object.entries(scores).filter(([, v]) => v > 0);
  let cumulative = 0;
  const slices = entries.map(([cat, val]) => {
    const pct = val / total;
    const startAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    cumulative += pct;
    const endAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    return { cat, val, pct, startAngle, endAngle };
  });

  const cx = 70, cy = 70, r = 60;

  function arcPath(start, end) {
    if (end - start >= 2 * Math.PI - 0.001) {
      return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.001} ${cy - r} Z`;
    }
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const large = end - start > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
  }

  return (
    <div className="flex gap-4 items-center">
      <svg width="140" height="140" viewBox="0 0 140 140">
        {slices.map((s) => (
          <path
            key={s.cat}
            d={arcPath(s.startAngle, s.endAngle)}
            fill={CATEGORY_COLORS[s.cat]}
            stroke="white"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <div className="flex flex-col gap-1.5 text-xs">
        {entries.map(([cat, val]) => (
          <div key={cat} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ background: CATEGORY_COLORS[cat] }}
            />
            <span className="text-gray-500">{cat}</span>
            <span className="ml-auto font-medium text-gray-800 pl-2">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PodiumBar({ team, rank }) {
  const heights = { 1: "h-20", 2: "h-14", 3: "h-10" };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-xs font-medium text-gray-600">
        {team.name.charAt(team.name.length - 1)}
      </div>
      <span className="text-xs text-gray-500 font-medium">{team.name}</span>
      <div
        className={`w-16 ${heights[rank]} rounded-t-md flex items-center justify-center`}
        style={{ background: "rgba(234,179,8,0.35)" }}
      >
        <span className="text-yellow-700 font-bold text-lg">{rank}</span>
      </div>
    </div>
  );
}

export default function Leaderboard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("registration");

  useEffect(() => {
    const tournament = mockTournaments.find((t) => t.id === Number(id));
    if (tournament) {
      setStatus(tournament.status);
    }
  }, [id]);

  const ranked = getRanked();
  const [expanded, setExpanded] = useState(null);

  if (!ALLOWED_STATUSES.includes(status)) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Leaderboard will be available after the tournament ends</p>
          <button
            onClick={() => navigate(`/tournament/${id}`)}
            className="px-6 py-2 bg-primary rounded-full text-sm font-medium"
          >
            Back to Tournament
          </button>
        </div>
      </div>
    );
  }

  const top3 = [ranked[1], ranked[0], ranked[2]];

  function toggle(id) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center py-10 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-5 pt-5 pb-2">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Leaderboard
          </h2>

          <div className="rounded-xl flex items-end justify-center gap-2 px-4 pt-6 pb-0 bg-gradient-to-t from-yellow-200 to-yellow-100">
            {top3.map((team, i) => {
              const rankMap = [2, 1, 3];
              return (
                <PodiumBar
                  key={team.id}
                  team={team}
                  rank={rankMap[i]}
                />
              );
            })}
          </div>
        </div>

        <div className="px-4 pt-4 pb-6 flex flex-col gap-1">
          {ranked.map((team, idx) => {
            const isOpen = expanded === team.id;
            const rank = idx + 1;
            const badgeColors = [
              "bg-yellow-400 text-yellow-900",
              "bg-yellow-300 text-yellow-800",
              "bg-yellow-200 text-yellow-700",
            ];
            const badge =
              badgeColors[rank - 1] || "bg-gray-200 text-gray-500";

            return (
              <div
                key={team.id}
                className="rounded-xl border border-gray-200 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(team.id)}
                  className="w-full flex items-center px-4 py-3 gap-3 hover:bg-gray-100 transition-colors text-left"
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${badge}`}
                  >
                    {rank}
                  </span>
                  <span className="flex-1 text-sm font-medium text-gray-800">
                    {team.name}
                  </span>
                  <span className="text-sm font-semibold text-gray-700">
                    {team.total}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-4 pb-4 pt-1 border-t border-gray-200 bg-white">
                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <PieChart scores={team.scores} />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                          Про команду
                        </p>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {team.description}
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {CATEGORIES.map((cat) => (
                            <div key={cat} className="flex items-center gap-2">
                              <div className="w-full rounded-full h-1.5 bg-gray-200 overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${(team.scores[cat] / 100) * 100}%`,
                                    background: CATEGORY_COLORS[cat],
                                  }}
                                />
                              </div>
                              <span className="text-xs text-gray-400 w-14 shrink-0">
                                {cat} {team.scores[cat]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}