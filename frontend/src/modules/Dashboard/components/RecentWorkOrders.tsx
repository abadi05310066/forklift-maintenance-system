import { Paper, Typography, Box, Chip } from "@mui/material";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

import type { AppLanguage } from "../../../theme/theme";

type Props = {
  language: AppLanguage;
};

export default function RecentWorkOrders({
  language,
}: Props) {

const rows = [
  {
    id: 1,
    order: "WO-001",
    forklift: "FL-001",
    type:
      language === "en"
        ? "Oil Change"
        : "تغيير زيت",
    status:
      language === "en"
        ? "Completed"
        : "مكتمل",
    date: "Today",
  },
  {
    id: 2,
    order: "WO-002",
    forklift: "FL-003",
    type:
      language === "en"
        ? "Inspection"
        : "فحص دوري",
    status:
      language === "en"
        ? "In Progress"
        : "جاري",
    date: "Yesterday",
  },
  {
    id: 3,
    order: "WO-003",
    forklift: "FL-007",
    type:
      language === "en"
        ? "Electrical"
        : "كهرباء",
    status:
      language === "en"
        ? "Open"
        : "مفتوح",
    date: "01/08",
  },
];
const columns: GridColDef[] = [
  {
    field: "order",
    headerName: language === "en" ? "Order" : "رقم الأمر",
    flex: 1,
    minWidth: 120,
  },
  {
    field: "forklift",
    headerName: language === "en" ? "Forklift" : "الرافعة",
    flex: 1,
    minWidth: 120,
  },
  {
    field: "type",
    headerName: language === "en" ? "Maintenance" : "نوع الصيانة",
    flex: 1.5,
    minWidth: 180,
  },
  {
    field: "status",
    headerName: language === "en" ? "Status" : "الحالة",
    flex: 1,
    minWidth: 150,
    renderCell: (params) => (
      <Chip
        size="small"
        label={params.value}
        color={
          params.value === "Completed" ||
          params.value === "مكتمل"
            ? "success"
            : params.value === "In Progress" ||
              params.value === "جاري"
            ? "warning"
            : "primary"
        }
      />
    ),
  },
  {
    field: "date",
    headerName: language === "en" ? "Date" : "التاريخ",
    flex: 1,
    minWidth: 120,
  },
];
return (
  <Paper
    elevation={0}
    sx={{
      mt: 2,
      borderRadius: 5,
      border: "1px solid #E5E7EB",
      overflow: "hidden",
    }}
  >
    <Box
      sx={{
        px: 3,
        py: 2,
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Typography
        variant="h6"
        fontWeight={800}
      >
        {language === "en"
          ? "Recent Work Orders"
          : "آخر أوامر العمل"}
      </Typography>
    </Box>

    <Box sx={{ height: 320 }}>

      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        disableColumnMenu
        hideFooter
        rowHeight={58}
        sx={{
          border: "none",

          "& .MuiDataGrid-columnHeaders": {
            bgcolor: "#F8FAFC",
            fontWeight: 800,
          },

          "& .MuiDataGrid-cell": {
            borderBottom:
              "1px solid #F1F5F9",
          },

          "& .MuiDataGrid-row:hover": {
            bgcolor: "#F8FAFC",
          },
        }}
      />

    </Box>
  </Paper>
);
}