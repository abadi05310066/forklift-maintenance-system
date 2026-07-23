import apiClient from "../../../api/apiClient";

export const forkliftService = {
  async getAll() {
    const response = await apiClient.get("/forklifts");
    return response.data;
  },

  async getById(id: number) {
    const response = await apiClient.get(`/forklifts/${id}`);
    return response.data;
  },

  async create(data: unknown) {
    const response = await apiClient.post("/forklifts", data);
    return response.data;
  },

  async update(id: number, data: unknown) {
    const response = await apiClient.put(`/forklifts/${id}`, data);
    return response.data;
  },

  async delete(id: number) {
    await apiClient.delete(`/forklifts/${id}`);
  },
};