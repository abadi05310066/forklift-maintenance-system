import type { Forklift } from "../../Forklifts/types/forklift";
import type { MaintenancePlan } from "../types/maintenancePlan";
import type { WorkOrder } from "../../WorkOrders/types/workOrder";

import { evaluatePlan } from "./preventiveMaintenanceEngine";

export const generatePreventiveWorkOrders = (
  forklifts: Forklift[],
  plans: MaintenancePlan[],
  existingOrders: WorkOrder[],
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
          Math.floor(
            Math.random() * 1000
          ),

        orderNumber: `WO-${Date.now()}`,

        forkliftId: forklift.id,

        preventivePlanId: plan.id,

        source:
          "PreventiveMaintenance",

        title: plan.name,

        description:
          plan.description,

        priority: "High",

        status: "Open",

        technician: "",

        createdDate: new Date()
          .toISOString()
          .substring(0, 10),

        estimatedHours:
          plan.estimatedHours,

        actualHours: 0,

        laborCost: 0,

        sparePartsCost: 0,

        externalCost: 0,

        totalCost: 0,

        notes: "",
      };

      newOrders.push(order);
    });
  });

  return newOrders;
};