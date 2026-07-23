import client from "./client";

export const maintenanceApi = {
  getPlans: () =>
    client.get("/maintenance-plans"),

  createPlan: (data: unknown) =>
    client.post(
      "/maintenance-plans",
      data
    ),

  updatePlan: (
    id: number,
    data: unknown
  ) =>
    client.put(
      `/maintenance-plans/${id}`,
      data
    ),

  deletePlan: (id: number) =>
    client.delete(
      `/maintenance-plans/${id}`
    ),
};