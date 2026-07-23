import client from "./client";

export const dashboardApi = {
  getDashboard: () =>
    client.get("/dashboard"),
};