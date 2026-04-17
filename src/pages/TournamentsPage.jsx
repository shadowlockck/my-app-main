import { useState, useEffect } from "react";
import TournamentCard from "../components/TournamentCard";
import { mockTournaments } from "../services/mockData";

const STATUS_LABELS = {
  registration: "Реєстрація відкрита",
  running: "В процесі",
  evaluation: "Оцінювання",
  finished: "Завершено",
};

const STATUS_COLORS = {
  registration: "bg-green-100 text-green-700",
  running: "bg-blue-100 text-blue-700",
  evaluation: "bg-yellow-100 text-yellow-700",
  finished: "bg-gray-100 text-gray-600",
};

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTournaments(mockTournaments);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="w-full min-h-screen bg-gray-100 p-6">Завантаження...</div>;
  }

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <div className="p-6 md:p-8 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {tournaments.map((tournament) => (
          <div key={tournament.id} className="relative">
            <span className={`absolute top-3 right-3 z-10 px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[tournament.status]}`}>
              {STATUS_LABELS[tournament.status]}
            </span>
            <TournamentCard tournament={tournament} />
          </div>
        ))}
      </div>
    </div>
  );
}
