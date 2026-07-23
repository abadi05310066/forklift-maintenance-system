import { useForkliftStore } from "../pages/Forklifts/store/forkliftStore";
import { useMaintenancePlanStore } from "../pages/PreventiveMaintenance/store/maintenancePlanStore";
import { useWorkOrderStore } from "../pages/WorkOrders/store/workOrderStore";

import { generatePreventiveWorkOrders } from "../pages/PreventiveMaintenance/services/autoWorkOrderGenerator";

export const runMaintenanceCoordinator = () => {
  const forkliftStore =
    useForkliftStore.getState();

  const maintenanceStore =
    useMaintenancePlanStore.getState();

  const workOrderStore =
    useWorkOrderStore.getState();

  const newOrders =
    generatePreventiveWorkOrders(
      forkliftStore.forklifts,
      maintenanceStore.plans,
      workOrderStore.workOrders,
      workOrderStore.hasOpenPreventiveWorkOrder
    );

  if (newOrders.length === 0) {
    return;
  }

  newOrders.forEach((order) => {
    workOrderStore.addWorkOrder(order);
  });
};