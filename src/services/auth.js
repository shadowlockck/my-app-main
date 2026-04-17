import api from "./api";
import { GOOGLE_CLIENT_ID } from "../constants/config";

export const authService = {
  async login(credentials) {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  async register(data) {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  async forgotPassword(email) {
    const response = await api.post("/auth/reset-password/send-code", { email });
    return response.data;
  },

  async verifyCode(email, code) {
    const response = await api.post("/auth/reset-password/verify-code", { email, code });
    return response.data;
  },

  async resetPassword(email, code, newPassword) {
    const response = await api.post("/auth/reset-password/confirm", { email, code, newPassword });
    return response.data;
  },

  async googleAuth(token) {
    const response = await api.post("/auth/google", { token });
    return response.data;
  },

  getGoogleClientId: () => GOOGLE_CLIENT_ID,
};
