import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";

import HomePage from "./pages/HomePage";
import DevLogin from "./pages/DevLogin";
import DevRegister from "./pages/DevRegister";
import TournamentsPage from "./pages/TournamentsPage";
import CreateTournamentPage from "./pages/CreateTournamentPage";
import CreateTeamPage from "./pages/CreateTeamPage";
import TournamentPage from "./pages/TournamentPage";
import UserProfile from "./pages/ProfilePage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPasswordVerification from "./pages/ResetPassword";
import { ProfileSettings, SkillsSettings, AppearanceSettings, AccountSettings } from "./pages/ProfileSettings";
import Leaderboard from "./pages/Leaderboard";
import ProjectReview from "./pages/ProjectReview";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<DevLogin />} />
        <Route path="/register" element={<DevRegister />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/password-reset" element={<ResetPasswordVerification />} />
      </Route>

      {/* Public Main Layout Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tournaments" element={<TournamentsPage />} />
        <Route path="/tournament/:id" element={<TournamentPage />} />
        <Route path="/users/:id" element={<UserProfile />} />
        <Route path="/tournament/:id/leaderboard" element={<Leaderboard />} />
      </Route>

      {/* Protected Routes with MainLayout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/create-tournament" element={<CreateTournamentPage />} />
          <Route path="/tournament/:id/create-team" element={<CreateTeamPage />} />
          <Route path="/settings/profile" element={<ProfileSettings />} />
          <Route path="/settings/skills" element={<SkillsSettings />} />
          <Route path="/settings/appearance" element={<AppearanceSettings />} />
          <Route path="/settings/account" element={<AccountSettings />} />
          <Route path="/tournament/:id/review" element={<ProjectReview />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;