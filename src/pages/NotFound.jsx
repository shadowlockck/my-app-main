import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-6">Сторінку не знайдено</p>
      <Link
        to="/"
        className="px-6 py-3 bg-primary rounded-full font-medium hover:bg-primary-hover transition"
      >
        На головну
      </Link>
    </div>
  );
}
