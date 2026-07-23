import {
  Button,
  Chip,
  Paper,
  Typography,
  Box,
} from "@mui/material";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import InboxRoundedIcon from "@mui/icons-material/InboxRounded";
import { useNavigate } from "react-router-dom";

import type { WorkOrder } from "../types/workOrder";

type Props = {
  workOrders: WorkOrder[];
};

const WorkOrdersTable = ({
  workOrders,
}: Props) => {
  const navigate = useNavigate();

  const columns: GridColDef[] = [
    {
      field: "workOrderNo",
      headerName: "رقم الأمر",
      flex: 1,
    },
    {
      field: "title",
      headerName: "العنوان",
      flex: 2,
    },
    {
      field: "priority",
      headerName: "الأولوية",
      flex: 1,
      renderCell: (params) => {
        const value = params.value as string;

        const map = {
          High: {
            label: "عالية",
            color: "error",
          },
          Medium: {
            label: "متوسطة",
            color: "warning",
          },
          Low: {
            label: "منخفضة",
            color: "success",
          },
        } as const;

        return (
          <Chip
            size="small"
            label={map[value as keyof typeof map]?.label ?? value}
            color={map[value as keyof typeof map]?.color ?? "default"}
          />
        );
      },
    },
    {
      field: "status",
      headerName: "الحالة",
      flex: 1,
      renderCell: (params) => {
        const value = params.value as string;

        const map = {
          Open: {
            label: "مفتوح",
            color: "default",
          },
          InProgress: {
            label: "قيد التنفيذ",
            color: "warning",
          },
          Completed: {
            label: "مكتمل",
            color: "success",
          },
        } as const;

        return (
          <Chip
            size="small"
            label={map[value as keyof typeof map]?.label ?? value}
            color={map[value as keyof typeof map]?.color ?? "default"}
          />
        );
      },
    },
    {
      field: "estimatedCost",
      headerName: "التكلفة التقديرية",
      flex: 1.2,
      renderCell: (params) =>
        `${Number(params.value).toLocaleString()} ريال`,
    },
    {
      field: "actualCost",
      headerName: "التكلفة الفعلية",
      flex: 1.2,
      renderCell: (params) =>
        `${Number(params.value).toLocaleString()} ريال`,
    },
    {
      field: "openedAt",
      headerName: "تاريخ الفتح",
      flex: 1.2,
      valueFormatter: (value) =>
        value
          ? new Date(value as string).toLocaleDateString("ar-SA")
          : "-",
    },
    {
      field: "actions",
      headerName: "",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          size="small"
          startIcon={<VisibilityIcon />}
          onClick={() =>
            navigate(`/workorders/${params.row.id}`)
          }
        >
          فتح
        </Button>
      ),
    },
  ];

  if (workOrders.length === 0) {
    return (
      <Paper
        sx={{
          mt: 3,
          p: 8,
          textAlign: "center",
          borderRadius: 3,
        }}
      >
        <InboxRoundedIcon
          sx={{
            fontSize: 70,
            color: "text.disabled",
            mb: 2,
          }}
        />

        <Typography variant="h6">
          لا توجد أوامر صيانة
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          لم يتم العثور على أي نتائج مطابقة للبحث أو الفلاتر.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper
      sx={{
        mt: 3,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Box sx={{ width: "100%" }}>
        <DataGrid
          autoHeight
          rows={workOrders}
          columns={columns}
          disableRowSelectionOnClick
          pageSizeOptions={[10, 20, 50, 100]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
                page: 0,
              },
            },
          }}
        />
      </Box>
    </Paper>
  );
};

export default WorkOrdersTable;