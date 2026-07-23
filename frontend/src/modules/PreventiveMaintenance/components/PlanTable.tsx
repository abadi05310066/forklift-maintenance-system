import { useMemo } from "react";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import {
  Chip,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { useNavigate } from "react-router-dom";
import type { GridRowParams } from "@mui/x-data-grid";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

import type { AppLanguage } from "../../../theme/theme";
import type {
  MaintenanceFrequency,
  PreventivePlan,
} from "../types/preventive";

type PlanTableProps = {
  language: AppLanguage;
  plans: PreventivePlan[];
  loading?: boolean;
  onEdit?: (plan: PreventivePlan) => void;
  onDelete?: (plan: PreventivePlan) => void;
};

function getFrequencyLabel(
  language: AppLanguage,
  frequency: MaintenanceFrequency,
) {
  if (language === "en") {
    switch (frequency) {
      case "Daily":
        return "Daily";
      case "Weekly":
        return "Weekly";
      case "Monthly":
        return "Monthly";
      case "Quarterly":
        return "Quarterly";
      case "SemiAnnual":
        return "Semi Annual";
      case "Annual":
        return "Annual";
      case "Hours":
        return "Hours";
    }
  }

  switch (frequency) {
    case "Daily":
      return "يومي";

    case "Weekly":
      return "أسبوعي";

    case "Monthly":
      return "شهري";

    case "Quarterly":
      return "ربع سنوي";

    case "SemiAnnual":
      return "نصف سنوي";

    case "Annual":
      return "سنوي";

    case "Hours":
      return "حسب ساعات التشغيل";
  }
}

export default function PlanTable({
  language,
  plans,
  loading = false,
  onEdit,
  onDelete,
}: PlanTableProps) {
  const navigate = useNavigate();
  const columns = useMemo<GridColDef[]>(
    () => [
      {
        field: "code",
        headerName:
          language === "en"
            ? "Code"
            : "الكود",
        flex: 1,
        minWidth: 120,
      },
      {
        field: "name",
        headerName:
          language === "en"
            ? "Plan"
            : "الخطة",
        flex: 1.5,
        minWidth: 220,
      },
      {
        field: "forkliftId",
        headerName:
          language === "en"
            ? "Forklift"
            : "الرافعة",
        flex: 1,
        minWidth: 150,
      },
      {
        field: "frequency",
        headerName:
          language === "en"
            ? "Frequency"
            : "التكرار",
        flex: 1,
        minWidth: 160,
        renderCell: (params) =>
          getFrequencyLabel(
            language,
            params.value as MaintenanceFrequency,
          ),
      },
      {
        field: "interval",
        headerName:
          language === "en"
            ? "Interval"
            : "الفترة",
        width: 110,
      },
      
        {
  field: "nextDueDate",
  headerName:
    language === "en"
      ? "Next Due"
      : "الاستحقاق القادم",
  flex: 1,
  minWidth: 180,
  renderCell: (params) => {
    const dueDate = new Date(params.value);
    const today = new Date();

    const diffDays = Math.ceil(
      (dueDate.getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    let color:
      | "error"
      | "warning"
      | "success" = "success";

    if (diffDays < 0) {
      color = "error";
    } else if (diffDays <= 7) {
      color = "warning";
    }

    return (
      <Chip
        size="small"
        color={color}
        label={
          dueDate.toLocaleDateString(
            language === "en"
              ? "en-US"
              : "ar-SA"
          )
        }
      />
    );
  },
},
      {
        field: "actions",
        headerName:
          language === "en"
            ? "Actions"
            : "الإجراءات",
        width: 140,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
          <Stack direction="row" spacing={1}>
  <Tooltip
    title={
      language === "en"
        ? "Edit"
        : "تعديل"
    }
  >
    <IconButton
      color="primary"
      onClick={() =>
        onEdit?.(params.row as PreventivePlan)
      }
    >
      <EditRoundedIcon />
    </IconButton>
  </Tooltip>

  <Tooltip
    title={
      language === "en"
        ? "Create Work Order"
        : "إنشاء أمر صيانة"
    }
  >
    <IconButton color="success">
      <BuildRoundedIcon />
    </IconButton>
  </Tooltip>

  <Tooltip
    title={
      language === "en"
        ? "Delete"
        : "حذف"
    }
  >
    <IconButton
      color="error"
      onClick={() =>
        onDelete?.(params.row as PreventivePlan)
      }
    >
      <DeleteRoundedIcon />
    </IconButton>
  </Tooltip>
</Stack>
        ),
      },
    ],
    [language, onDelete, onEdit],
  );

  return (
    <DataGrid
      rows={plans}
      columns={columns}
      loading={loading}
      onRowClick={(params: GridRowParams) => {
  navigate(
    `/preventive-maintenance/${params.row.id}`
  );
}}
      autoHeight
      disableRowSelectionOnClick
      pageSizeOptions={[10, 25, 50]}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 10,
            page: 0,
          },
        },
      }}
      sx={{
        border: 0,
        "& .MuiDataGrid-columnHeaders": {
          fontWeight: 700,
        },
      }}
    />
  );
}