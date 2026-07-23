import type { MaintenanceRecord } from "../types/maintenance";

export const calculateTotalMaintenanceCost = (
  records: MaintenanceRecord[]
) => {
  return records.reduce(
    (total, record) => total + record.totalCost,
    0
  );
};

export const calculateMonthlyCost = (
  records: MaintenanceRecord[],
  month: number,
  year: number
) => {
  return records
    .filter((record) => {
      const date = new Date(record.date);

      return (
        date.getMonth() + 1 === month &&
        date.getFullYear() === year
      );
    })
    .reduce(
      (total, record) => total + record.totalCost,
      0
    );
};

export const calculateYearlyCost = (
  records: MaintenanceRecord[],
  year: number
) => {
  return records
    .filter((record) => {
      return (
        new Date(record.date).getFullYear() === year
      );
    })
    .reduce(
      (total, record) => total + record.totalCost,
      0
    );
};

export const calculateOperatingHourCost = (
  totalCost: number,
  operatingHours: number
) => {
  if (operatingHours === 0) return 0;

  return Number(
    (totalCost / operatingHours).toFixed(2)
  );
};