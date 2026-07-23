import type { Forklift } from "../../Forklifts/types/forklift";
import type { MaintenancePlan } from "../types/maintenancePlan";
import type { MaintenanceAlert } from "../types/maintenanceAlert";

import { evaluatePlan } from "./preventiveMaintenanceEngine";

export const generateMaintenanceAlerts = (
  forklifts: Forklift[],
  plans: MaintenancePlan[]
): MaintenanceAlert[] => {
  const alerts: MaintenanceAlert[] = [];

  forklifts.forEach((forklift) => {
    plans.forEach((plan) => {
      if (
        !plan.forkliftIds.includes(
          forklift.id
        )
      ) {
        return;
      }

      const result = evaluatePlan(
        forklift,
        plan
      );

      alerts.push({
        id: Number(
          `${forklift.id}${plan.id}`
        ),

        forkliftId: forklift.id,

        planId: plan.id,

        forkliftName: `${forklift.code} - ${forklift.brand}`,

        planName: plan.name,

        level: result.status,

        currentValue:
          plan.type === "Hours"
            ? forklift.hourMeter
            : 0,

        targetValue: plan.interval,

        remaining: result.remaining,

        message: result.message,
      });
    });
  });

  return alerts;
};