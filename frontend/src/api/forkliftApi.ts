import client from "./client";

export const forkliftApi = {
  getAll: () => client.get("/forklifts"),

  getById: (id: number) =>
    client.get(`/forklifts/${id}`),

  create: (data: unknown) =>
    client.post("/forklifts", data),

  update: (
    id: number,
    data: unknown
  ) =>
    client.put(
      `/forklifts/${id}`,
      data
    ),

  delete: (id: number) =>
    client.delete(`/forklifts/${id}`),
};