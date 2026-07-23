import { useState } from "react";
import {
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import AddMaintenanceDialog from "./AddMaintenanceDialog";
import { useForkliftStore } from "../store/forkliftStore";

const columns: GridColDef[] = [
  {
    field: "date",
    headerName: "التاريخ",
    flex: 1,
  },
  {
    field: "operatingHours",
    headerName: "ساعات التشغيل",
    flex: 1,
  },
  {
    field: "maintenanceType",
    headerName: "نوع الصيانة",
    flex: 1.5,
    valueGetter: (value) => {
      switch (value) {
        case "Periodic":
          return "صيانة دورية";
        case "Repair":
          return "إصلاح";
        case "Emergency":
          return "طارئة";
        default:
          return value;
      }
    },
  },
  {
    field: "totalCost",
    headerName: "التكلفة",
    flex: 1,
    valueFormatter: (value) => `${value} ريال`,
  },
  {
    field: "status",
    headerName: "الحالة",
    flex: 1,
    renderCell: () => (
      <Chip
        color="success"
        label="مكتملة"
        size="small"
      />
    ),
  },
];

const MaintenanceTab = () => {
  const [open, setOpen] = useState(false);

  const maintenance = useForkliftStore(
    (state) => state.maintenance
  );

  return (
    <>
      <Stack spacing={3}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h5" fontWeight={700}>
            سجل الصيانة
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
          >
            إضافة عملية صيانة
          </Button>
        </Stack>

        <Paper sx={{ height: 500 }}>
          <DataGrid
            rows={maintenance}
            columns={columns}
            pageSizeOptions={[5, 10]}
          />
        </Paper>
      </Stack>

      <AddMaintenanceDialog
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default MaintenanceTab;