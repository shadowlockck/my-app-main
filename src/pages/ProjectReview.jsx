import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const db = {
  tournament: {
    name: "Tournament 2024",
    registrationDeadline: "2024-03-01",
    submissionDeadline: "2024-03-15",
    reviewDeadline: "2024-03-20",
  },
  reviewSession: {
    reviewed: 2,
    total: 5,
  },
  teams: [
    {
      id: 1,
      name: "Team 1",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      videoThumb: "/tournament-cover.svg",
      githubUrl: "https://github.com/team1/project",
      description:
        "Наш проєкт — це платформа для управління командними задачами в реальному часі. Ми використали React на фронтенді та Node.js з PostgreSQL на бекенді.\n\nСистема підтримує ролі користувачів, сповіщення в реальному часі через WebSocket та детальну аналітику.",
      scores: { Functionality: 0, Frontend: 0, Backend: 0 },
      isSubmitted: true,
    },
    {
      id: 2,
      name: "Team 2",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      videoThumb: "/tournament-cover.svg",
      githubUrl: "https://github.com/team2/project",
      description:
        "Розробили інноваційну платформу для електронної комерції з AI-рекомендаціями.\n\nВикористали Next.js, Python FastAPI та MongoDB.",
      scores: { Functionality: 0, Frontend: 0, Backend: 0 },
      isSubmitted: true,
    },
    {
      id: 3,
      name: "Team 3",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      videoThumb: "/tournament-cover.svg",
      githubUrl: "https://github.com/team3/project",
      description:
        "Curabitur vel nisl eget urna elementum feugiat. In condimentum, augue quis vehicula porta.\n\nAenean ut tristique erat, ut interdum nisl.",
      scores: { Functionality: 0, Frontend: 0, Backend: 0 },
      isSubmitted: true,
    },
  ],
};

function getRingColor(score) {
  if (score === 0) return "#e5e7eb";
  if (score <= 40) return "#fbbf24";
  if (score <= 70) return "#f59e0b";
  return "#eab308";
}

function CircleScore({ score }) {
  const r = 70;
  const circ = 2 * Math.PI * r;
  const pct = score / 100;
  const stroke = getRingColor(score);

  return (
    <div className="flex items-center justify-center">
      <svg width="180" height="180" viewBox="0 0 180 180">
        <circle cx="90" cy="90" r={r} fill="none" stroke="#e5e7eb" strokeWidth="14" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="14"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
          strokeLinecap="round"
          transform="rotate(-90 90 90)"
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
        <text
          x="90"
          y="90"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="36"
          fontWeight="700"
          fill="#1f2937"
        >
          {score}
        </text>
      </svg>
    </div>
  );
}

function Slider({ label, value, onChange }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-semibold text-gray-800">{label}</span>
        <span className="text-xs font-medium text-gray-500">{value}</span>
      </div>
      <div className="relative h-2 rounded-full bg-gray-200">
        <div
          className="absolute left-0 top-0 h-2 rounded-full bg-yellow-400 transition-all duration-200"
          style={{ width: `${value}%` }}
        />
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-2"
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 border-yellow-400 shadow pointer-events-none transition-all duration-200"
          style={{ left: `calc(${value}% - 10px)` }}
        />
      </div>
    </div>
  );
}

function VideoPlayer({ team }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-100 bg-black relative aspect-video">
      {!playing ? (
        <>
          <img
            src={team.videoThumb}
            alt="video thumbnail"
            className="w-full h-full object-cover opacity-80"
          />
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center group"
          >
            <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        </>
      ) : (
        <video
          src={team.videoUrl}
          controls
          autoPlay
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}

export default function ProjectReview() {
  const { id: tournamentId } = useParams();
  const navigate = useNavigate();
  const { user, USER_ROLES } = useAuth();
  const { reviewed, total } = db.reviewSession;
  const teams = db.teams.filter(t => t.isSubmitted);

  const isReviewOpen = true;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState(
    Object.fromEntries(teams.map((t) => [t.id, { ...t.scores }]))
  );
  const [submitted, setSubmitted] = useState({});

  const team = teams[currentIdx];
  const teamScores = scores[team?.id] || { Functionality: 0, Frontend: 0, Backend: 0 };
  const avgScore = Math.round(
    Object.values(teamScores).reduce((a, b) => a + b, 0) / Object.keys(teamScores).length
  );

  function setScore(cat, val) {
    setScores((prev) => ({
      ...prev,
      [team.id]: { ...prev[team.id], [cat]: val },
    }));
  }

  function handleSubmit() {
    setSubmitted((prev) => ({ ...prev, [team.id]: true }));
    if (currentIdx < teams.length - 1) {
      setTimeout(() => setCurrentIdx((i) => i + 1), 400);
    }
  }

  const progress = ((reviewed + Object.keys(submitted).length) / total) * 100;

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Потрібно увійти в систему</p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2 bg-primary rounded-full"
          >
            Увійти
          </button>
        </div>
      </div>
    );
  }

  if (user?.role !== USER_ROLES.JURY && user?.role !== USER_ROLES.ADMIN) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Доступ обмежено</h2>
          <p className="text-gray-500">Ця сторінка доступна тільки для журі</p>
          <button
            onClick={() => navigate(`/tournament/${tournamentId}`)}
            className="mt-4 px-6 py-2 bg-primary rounded-full"
          >
            Назад до турніру
          </button>
        </div>
      </div>
    );
  }

  if (!isReviewOpen) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Оцінювання ще не розпочалось</h2>
          <p className="text-gray-500">Дочекайтесь завершення дедлайну подачі робіт</p>
          <button
            onClick={() => navigate(`/tournament/${tournamentId}`)}
            className="mt-4 px-6 py-2 bg-primary rounded-full"
          >
            Назад до турніру
          </button>
        </div>
      </div>
    );
  }

  if (teams.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Немає робіт для оцінювання</h2>
          <p className="text-gray-500">Команди ще не завантажили свої роботи</p>
          <button
            onClick={() => navigate(`/tournament/${tournamentId}`)}
            className="mt-4 px-6 py-2 bg-primary rounded-full"
          >
            Назад до турніру
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 px-3 sm:py-8 sm:px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(`/tournament/${tournamentId}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-lg font-bold">Оцінювання: {db.tournament.name}</h1>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 px-4 py-3 mb-4 flex items-center gap-4">
          <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">
            Оцінено {reviewed + Object.keys(submitted).length} з {total}
          </span>
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-400 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {teams.length > 1 && (
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
            {teams.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setCurrentIdx(i)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap border transition-all ${
                  currentIdx === i
                    ? "bg-yellow-400 border-yellow-400 text-yellow-900"
                    : submitted[t.id]
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-white border-gray-200 text-gray-600"
                }`}
              >
                {t.name} {submitted[t.id] ? "✓" : ""}
              </button>
            ))}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-4 pt-4 pb-2">
            <h2 className="text-base font-semibold text-gray-800">{team.name}</h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-0">
            <div className="flex-1 px-4 pb-4 space-y-4">
              <VideoPlayer team={team} />

              <p className="text-sm font-semibold text-gray-800">Відео роботи</p>

              <div className="border border-gray-100 rounded-2xl px-4 py-3">
                <p className="text-sm font-semibold text-gray-800 mb-1">Посилання на GitHub</p>
                <a
                  href={team.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline break-all flex items-center gap-1"
                >
                  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
                  </svg>
                  {team.githubUrl}
                </a>
              </div>

              <div className="border border-gray-100 rounded-2xl px-4 py-3">
                <p className="text-sm font-semibold text-gray-800 mb-2">Про проєкт</p>
                <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                  {team.description.split("\n\n").map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:w-64 xl:w-72 border-t lg:border-t-0 lg:border-l border-gray-100 px-4 py-4 flex flex-col">
              <CircleScore score={avgScore} />

              <div className="mt-4 flex-1">
                {Object.keys(teamScores).map((cat) => (
                  <Slider
                    key={cat}
                    label={cat}
                    value={teamScores[cat]}
                    onChange={(v) => setScore(cat, v)}
                  />
                ))}
              </div>

              <button
                onClick={handleSubmit}
                disabled={submitted[team.id]}
                className={`mt-4 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  submitted[team.id]
                    ? "bg-green-100 text-green-700 cursor-default"
                    : "bg-yellow-400 hover:bg-yellow-500 active:scale-95 text-yellow-900"
                }`}
              >
                {submitted[team.id] ? "✓ Оцінено" : "Оцінити"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
