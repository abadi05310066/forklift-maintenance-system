import type { Forklift } from "../../Forklifts/types/forklift";
import type { MaintenancePlan } from "../types/maintenancePlan";
import type { WorkOrder } from "../../WorkOrders/types/workOrder";

import { evaluatePlan } from "./preventiveMaintenanceEngine";

export const generatePreventiveWorkOrders = (
  forklifts: Forklift[],
  plans: MaintenancePlan[],
  _existingOrders: WorkOrder[],
  hasOpenPreventiveWorkOrder: (
    forkliftId: number,
    preventivePlanId: number
  ) => boolean
): WorkOrder[] => {
  const newOrders: WorkOrder[] = [];

  forklifts.forEach((forklift) => {
    plans.forEach((plan) => {
      if (
        !plan.forkliftIds.includes(
          forklift.id
        )
      ) {
        return;
      }

      const result =
        evaluatePlan(
          forklift,
          plan
        );

      if (result.status !== "Due") {
        return;
      }

      if (
        hasOpenPreventiveWorkOrder(
          forklift.id,
          plan.id
        )
      ) {
        return;
      }

      const order: WorkOrder = {
  id:
    Date.now() +
    Math.floor(Math.random() * 1000),

  workOrderNo: `WO-${Date.now()}`,

  forkliftId: forklift.id,

  title: plan.name,

  description: plan.description,

  priority: "HIGH",

  status: "OPEN",

  laborCost: 0,

  partsCost: 0,

  estimatedCost: plan.estimatedCost,

  actualCost: 0,

  totalCost: 0,

  openedAt: new Date().toISOString(),

  createdAt: new Date().toISOString(),

  updatedAt: new Date().toISOString(),
};

      newOrders.push(order);
    });
  });

  return newOrders;
};