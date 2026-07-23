import client from "./client";

export const workOrderApi = {
  getAll: () =>
    client.get("/work-orders"),

  create: (data: unknown) =>
    client.post("/work-orders", data),

  update: (
    id: number,
    data: unknown
  ) =>
    client.put(
      `/work-orders/${id}`,
      data
    ),

  delete: (id: number) =>
    client.delete(`/work-orders/${id}`),
};