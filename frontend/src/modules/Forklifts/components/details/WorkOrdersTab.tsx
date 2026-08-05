import {
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

const columns: GridColDef[] = [
  {
    field: "number",
    headerName: "رقم الأمر",
    flex: 1,
  },
  {
    field: "title",
    headerName: "الوصف",
    flex: 2,
  },
  {
    field: "priority",
    headerName: "الأولوية",
    flex: 1,
    renderCell: ({ value }) => (
      <Chip
        label={value}
        color={
          value === "عالية"
            ? "error"
            : value === "متوسطة"
            ? "warning"
            : "success"
        }
        size="small"
      />
    ),
  },
  {
    field: "status",
    headerName: "الحالة",
    flex: 1,
    renderCell: ({ value }) => (
      <Chip
        label={value}
        color={
          value === "مكتمل"
            ? "success"
            : value === "قيد التنفيذ"
            ? "warning"
            : "default"
        }
        size="small"
      />
    ),
  },
  {
    field: "assignedTo",
    headerName: "الفني",
    flex: 1,
  },
  {
    field: "date",
    headerName: "التاريخ",
    flex: 1,
  },
];

const rows = [
  {
    id: 1,
    number: "WO-1001",
    title: "تغيير زيت المحرك",
    priority: "متوسطة",
    status: "مكتمل",
    assignedTo: "محمد",
    date: "2026-08-03",
  },
  {
    id: 2,
    number: "WO-1002",
    title: "فحص النظام الهيدروليكي",
    priority: "عالية",
    status: "قيد التنفيذ",
    assignedTo: "أحمد",
    date: "2026-08-05",
  },
];

export default function WorkOrdersTab() {
  return (
    <Stack spacing={3}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          border: "1px solid #E2E8F0",
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
        >
          أوامر العمل
        </Typography>

        <Typography
          mt={1}
          color="text.secondary"
        >
          جميع أوامر العمل المرتبطة بهذه الرافعة.
        </Typography>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          height: 520,
          borderRadius: 4,
          border: "1px solid #E2E8F0",

          "& .MuiDataGrid-columnHeaders": {
            bgcolor: "#F8FAFC",
          },
        }}
      >
        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[10, 25]}
          disableRowSelectionOnClick
        />
      </Paper>
    </Stack>
  );
}
