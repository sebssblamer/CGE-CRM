import { defineStore } from "pinia";
import { login } from "../api/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    accessToken: localStorage.getItem("accessToken"),
    refreshToken: localStorage.getItem("refreshToken"),
  }),

  actions: {
    async loginUser(email, password) {
      const data = await login(email, password);

      this.accessToken = data.access_token;
      this.refreshToken = data.refresh_token;

      localStorage.setItem("accessToken", data.access_token);
      localStorage.setItem("refreshToken", data.refresh_token);
    },

    logout() {
      this.accessToken = null;
      this.refreshToken = null;

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    },
  },
});