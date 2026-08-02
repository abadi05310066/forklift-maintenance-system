import { Chip, type ChipProps } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

export type StatusType =
  | "working"
  | "maintenance"
  | "stopped"
  | "open"
  | "in_progress"
  | "completed"
  | "pending"
  | "cancelled"
  | "active"
  | "inactive"
  | "Working"
  | "Maintenance"
  | "Stopped";

type NormalizedStatus =
  | "working"
  | "maintenance"
  | "stopped"
  | "open"
  | "in_progress"
  | "completed"
  | "pending"
  | "cancelled"
  | "active"
  | "inactive";

type StatusChipProps = {
  status: StatusType;
  sx?: SxProps<Theme>;
};

const config: Record<
  NormalizedStatus,
  {
    label: string;
    color: ChipProps["color"];
  }
> = {
  working: {
    label: "تعمل",
    color: "success",
  },

  maintenance: {
    label: "تحت الصيانة",
    color: "warning",
  },

  stopped: {
    label: "متوقفة",
    color: "error",
  },

  open: {
    label: "مفتوح",
    color: "info",
  },

  in_progress: {
    label: "قيد التنفيذ",
    color: "warning",
  },

  completed: {
    label: "مكتمل",
    color: "success",
  },

  pending: {
    label: "بانتظار التنفيذ",
    color: "secondary",
  },

  cancelled: {
    label: "ملغي",
    color: "error",
  },

  active: {
    label: "نشط",
    color: "success",
  },

  inactive: {
    label: "غير نشط",
    color: "default",
  },
};

export default function StatusChip({
  status,
  sx,
}: StatusChipProps) {
  const normalizedStatus = status.toLowerCase() as NormalizedStatus;
  const item = config[normalizedStatus];

  return (
    <Chip
      label={item.label}
      color={item.color}
      size="small"
      variant="filled"
      sx={{
        fontWeight: 600,
        ...sx,
      }}
    />
  );
}