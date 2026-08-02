import { Box, Chip, IconButton } from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";
import type {
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useMaintenanceStore } from "../store/maintenanceStore";
import type { Maintenance } from "../store/maintenanceStore";

interface MaintenanceTableProps {
  onView: (maintenance: Maintenance) => void;
  onEdit: (maintenance: Maintenance) => void;
  onDelete: (maintenance: Maintenance) => void;
}

const MaintenanceTable = ({
  onView,
  onEdit,
  onDelete,
}: MaintenanceTableProps) => {
  const maintenances = useMaintenanceStore(
    (state) => state.maintenances
  );

  const columns: GridColDef[] = [
    {
      field: "workOrder",
      headerName: "رقم الأمر",
      flex: 1,
    },
    {
      field: "asset",
      headerName: "الأصل",
      flex: 1,
    },
    {
      field: "type",
      headerName: "نوع الصيانة",
      flex: 1,
      renderCell: (params) => {
        const value =
          params.value === "Preventive"
            ? "وقائية"
            : params.value === "Corrective"
            ? "تصحيحية"
            : "طارئة";

        return value;
      },
    },
    {
      field: "priority",
      headerName: "الأولوية",
      flex: 1,
      renderCell: (params) => {
        const value =
          params.value === "Low"
            ? "منخفضة"
            : params.value === "Medium"
            ? "متوسطة"
            : params.value === "High"
            ? "عالية"
            : "حرجة";

        return value;
      },
    },
    {
      field: "status",
      headerName: "الحالة",
      flex: 1,
      renderCell: (
        params: GridRenderCellParams
      ) => (
        <Chip
          size="small"
          label={
            params.value === "Open"
              ? "مفتوح"
              : params.value === "In Progress"
              ? "قيد التنفيذ"
              : params.value === "Completed"
              ? "مكتمل"
              : "ملغي"
          }
          color={
            params.value === "Open"
              ? "warning"
              : params.value === "In Progress"
              ? "info"
              : params.value === "Completed"
              ? "success"
              : "default"
          }
        />
      ),
    },
    {
      field: "technician",
      headerName: "الفني",
      flex: 1,
    },
    {
      field: "plannedDate",
      headerName: "التاريخ",
      flex: 1,
    },
    {
      field: "actions",
      headerName: "الإجراءات",
      sortable: false,
      filterable: false,
      width: 170,
      renderCell: (
        params: GridRenderCellParams
      ) => {
        const maintenance = params.row as Maintenance;

        return (
          <Box
            sx={{
              display: "flex",
              gap: 0.5,
            }}
          >
            <IconButton
              size="small"
              color="primary"
              onClick={() => onView(maintenance)}
            >
              <VisibilityIcon />
            </IconButton>

            <IconButton
              size="small"
              color="warning"
              onClick={() => onEdit(maintenance)}
            >
              <EditIcon />
            </IconButton>

            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(maintenance)}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        );
      },
    },
  ];

  return (
    <Box sx={{ height: 600 }}>
      <DataGrid
        rows={maintenances}
        columns={columns}
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
      />
    </Box>
  );
};

export default MaintenanceTable;