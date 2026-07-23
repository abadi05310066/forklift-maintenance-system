import apiClient from "../../../api/apiClient";
import type { WorkOrder } from "../types/workOrder";

export const workOrderService = {
  async getAll(): Promise<WorkOrder[]> {
    const response = await apiClient.get("/work-orders");
    return response.data;
  },

  async getById(id: number): Promise<WorkOrder> {
    const response = await apiClient.get(`/work-orders/${id}`);
    return response.data;
  },

  async create(data: Partial<WorkOrder>) {
    const response = await apiClient.post(
      "/work-orders",
      data
    );

    return response.data;
  },

  async update(id: number, data: Partial<WorkOrder>) {

  const payload = {
    forkliftId: data.forkliftId,
    assignedToId: data.assignedToId,
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: data.status,
    estimatedCost: data.estimatedCost,
    actualCost: data.actualCost,
    completedAt: data.completedAt,
  };
  console.log("SERVICE PAYLOAD:", payload);
console.log("UPDATE PAYLOAD", payload);
  const response = await apiClient.put(
    `/work-orders/${id}`,
    payload
  );

  return response.data;
},

  async delete(id: number) {
    await apiClient.delete(
      `/work-orders/${id}`
    );
  },
};