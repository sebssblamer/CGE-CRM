import { useAuthStore } from "../stores/auth";
import { refreshToken } from "./api";

export async function apiFetch(url, options = {}) {

  const auth = useAuthStore();

  options.headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${auth.accessToken}`,
  };

  let response = await fetch(url, options);

  if (response.status === 401) {

    const payload = JSON.parse(atob(auth.refreshToken.split(".")[1]));
    const userId = payload.sub;

    const data = await refreshToken(userId, auth.refreshToken);

    auth.accessToken = data.accessToken;
    auth.refreshToken = data.refreshToken;

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    options.headers.Authorization = `Bearer ${data.accessToken}`;

    response = await fetch(url, options);
  }

  return response.json();
}
