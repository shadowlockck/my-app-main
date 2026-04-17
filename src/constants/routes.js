export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/password-reset",
  
  TOURNAMENTS: "/tournaments",
  TOURNAMENT_DETAIL: "/tournament/:id",
  CREATE_TOURNAMENT: "/create-tournament",
  CREATE_TEAM: "/tournaments/:id/create-team",
  
  PROFILE: "/users/:id",
  SETTINGS_PROFILE: "/settings/profile",
  SETTINGS_SKILLS: "/settings/skills",
  SETTINGS_APPEARANCE: "/settings/appearance",
  SETTINGS_ACCOUNT: "/settings/account",
  
  NOT_FOUND: "*",
};

export const PROTECTED_ROUTES = [
  ROUTES.CREATE_TOURNAMENT,
  ROUTES.CREATE_TEAM,
  ROUTES.SETTINGS_PROFILE,
  ROUTES.SETTINGS_SKILLS,
  ROUTES.SETTINGS_APPEARANCE,
  ROUTES.SETTINGS_ACCOUNT,
];
