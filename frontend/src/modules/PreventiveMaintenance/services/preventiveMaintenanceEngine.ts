import type { Forklift } from "../../Forklifts/types/forklift";
import type { MaintenancePlan } from "../types/maintenancePlan";

export type PlanStatus =
  | "Normal"
  | "Warning"
  | "Due"
  | "Overdue";

export type MaintenanceResult = {
  forkliftId: number;

  planId: number;

  remainingHours: number;

  remainingDays: number;

  remaining: number;

  message: string;

  status: PlanStatus;
};

export const evaluatePlan = (
  forklift: Forklift,
  plan: MaintenancePlan
): MaintenanceResult => {
  let remainingHours = 0;

  let remainingDays = 0;

  let remaining = 0;

  let message = "";

  if (plan.type === "Hours") {
    remainingHours =
      plan.interval -
      (forklift.operatingHours %
        plan.interval);

    remaining = remainingHours;

    message = `متبقي ${remainingHours} ساعة`;
  }

  if (plan.type === "Days") {
    if (!plan.lastExecutionDate) {
      remainingDays = 0;
    } else {
      const last = new Date(
        plan.lastExecutionDate
      );

      const today = new Date();

      const diff = Math.floor(
        (today.getTime() -
          last.getTime()) /
          (1000 * 60 * 60 * 24)
      );

      remainingDays =
        plan.interval - diff;
    }

    remaining = remainingDays;

    message = `متبقي ${remainingDays} يوم`;
  }

  let status: PlanStatus = "Normal";

  if (plan.type === "Hours") {
    if (remainingHours < 0) {
      status = "Overdue";

      message = `متأخر ${Math.abs(
        remainingHours
      )} ساعة`;
    } else if (remainingHours === 0) {
      status = "Due";

      message = "مستحق الآن";
    } else if (
      remainingHours <=
      plan.alertBefore
    ) {
      status = "Warning";

      message = `متبقي ${remainingHours} ساعة`;
    }
  } else {
    if (remainingDays < 0) {
      status = "Overdue";

      message = `متأخر ${Math.abs(
        remainingDays
      )} يوم`;
    } else if (remainingDays === 0) {
      status = "Due";

      message = "مستحق الآن";
    } else if (
      remainingDays <=
      plan.alertBefore
    ) {
      status = "Warning";

      message = `متبقي ${remainingDays} يوم`;
    }
  }

  return {
    forkliftId: forklift.id,

    planId: plan.id,

    remainingHours,

    remainingDays,

    remaining,

    message,

    status,
  };
};