import {
  Button,
  Chip,
  Paper,
} from "@mui/material";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";

import { useWorkOrderStore } from "../store/workOrderStore";

const WorkOrdersTable = () => {
  const navigate = useNavigate();

  const workOrders = useWorkOrderStore(
    (state) => state.workOrders
  );

  const columns: GridColDef[] = [
    {
      field: "orderNumber",
      headerName: "رقم الأمر",
      flex: 1,
    },
    {
      field: "title",
      headerName: "العنوان",
      flex: 1.5,
    },
    {
      field: "technician",
      headerName: "الفني",
      flex: 1,
    },
    {
      field: "priority",
      headerName: "الأولوية",
      flex: 1,
      renderCell: (params) => {
        const value = params.value;

        return (
          <Chip
            size="small"
            color={
              value === "Critical"
                ? "error"
                : value === "High"
                ? "warning"
                : value === "Medium"
                ? "primary"
                : "default"
            }
            label={value}
          />
        );
      },
    },
    {
      field: "status",
      headerName: "الحالة",
      flex: 1,
      renderCell: (params) => (
        <Chip
          size="small"
          label={params.value}
          color={
            params.value === "Completed"
              ? "success"
              : params.value === "Cancelled"
              ? "error"
              : "warning"
          }
        />
      ),
    },
    {
      field: "totalCost",
      headerName: "التكلفة",
      flex: 1,
      renderCell: (params) =>
        `${params.value.toLocaleString()} ريال`,
    },
    {
      field: "createdDate",
      headerName: "التاريخ",
      flex: 1,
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
  onClick={() => {
    console.log("ROW DATA:", params.row);
    console.log("Navigate To:", `/workorders/${params.row.id}`);

    navigate(`/workorders/${params.row.id}`);
  }}
>
  فتح
</Button>
      ),
    },
  ];

  return (
    <Paper
      sx={{
        mt: 3,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <DataGrid
        autoHeight
        rows={workOrders}
        columns={columns}
        pageSizeOptions={[10, 20, 50]}
        disableRowSelectionOnClick
      />
    </Paper>
  );
};

export default WorkOrdersTable;