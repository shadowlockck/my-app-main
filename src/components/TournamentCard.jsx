import { useNavigate } from "react-router-dom";

export default function TournamentCard({ tournament }) {
  const navigate = useNavigate();

  const status = tournament.status || "registration";
  
  const buttonConfig = {
    registration: { text: "Join", className: "bg-primary hover:opacity-90" },
    running: { text: "View", className: "bg-blue-500 text-white hover:bg-blue-600" },
    evaluation: { text: "Results", className: "bg-purple-500 text-white hover:bg-purple-600", link: "leaderboard" },
    finished: { text: "Results", className: "bg-gray-500 text-white hover:bg-gray-600", link: "leaderboard" },
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (button.link) {
      navigate(`/tournament/${tournament.id}/${button.link}`);
    } else {
      navigate(`/tournament/${tournament.id}`);
    }
  };

  const isFull = (tournament.teamsCount || 0) >= (tournament.teamsMax || 100);

  const button = buttonConfig[status] || buttonConfig.registration;

  return (
    <div
      className="w-full bg-white border border-gray-200 rounded-2xl p-5 flex flex-col h-[320px] hover:shadow-lg transition cursor-pointer"
      onClick={() => navigate(`/tournament/${tournament.id}`)}
    >
      {/* IMAGE */}
      <div className="w-full h-36 rounded-xl overflow-hidden shrink-0">
        {tournament.image && (
          <img
            src={tournament.image}
            alt={tournament.title}
            className="w-full h-full object-cover"
          />
        )}
        {!tournament.image && (
          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600"></div>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-col flex-1 justify-between gap-3 mt-3">
        {/* TEXT */}
        <div className="min-h-0">
          <h3 className="text-lg font-semibold mb-1 truncate">
            {tournament.title || "Tournament"}
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
            {tournament.description || ""}
          </p>
        </div>

        <button
            onClick={(e) => {
              e.stopPropagation();
              const targetPath = button.link 
                ? `/tournament/${tournament.id}/${button.link}`
                : `/tournament/${tournament.id}`;
              navigate(targetPath);
            }}
            className={`${button.className} px-5 py-2.5 rounded-full text-sm font-medium transition whitespace-nowrap w-full`}
            disabled={status === "registration" && isFull}
          >
            {status === "registration" && isFull ? "Full" : button.text}
          </button>
      </div>
    </div>
  );
}
