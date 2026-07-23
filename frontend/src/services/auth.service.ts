import apiClient from "../api/apiClient";

export async function login(username: string, password: string) {
  const response = await apiClient.post("/auth/login", {
    username,
    password,
  });

  return response.data;
}