import { useState } from "react";
import {
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";

import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

import AddMaintenanceDialog from "../dialogs/AddMaintenanceDialog";
import { useForkliftStore } from "../../store/forkliftStore";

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
    valueGetter: (_, row) => {
      switch (row.maintenanceType) {
        case "Periodic":
          return "صيانة دورية";

        case "Repair":
          return "إصلاح";

        case "Emergency":
          return "طارئة";

        default:
          return row.maintenanceType;
      }
    },
  },
  {
    field: "totalCost",
    headerName: "التكلفة",
    flex: 1,
    valueFormatter: (value) =>
      `${Number(value).toLocaleString()} ريال`,
  },
  {
    field: "status",
    headerName: "الحالة",
    flex: 1,
    renderCell: () => (
      <Chip
        label="مكتملة"
        color="success"
        size="small"
      />
    ),
  },
];

export default function MaintenanceTab() {
  const [open, setOpen] = useState(false);

  const maintenance = useForkliftStore(
    (state) => state.maintenance
  );

  return (
    <>
      <Stack spacing={3}>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E2E8F0",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <BuildRoundedIcon
                color="primary"
              />

              <Typography
                variant="h6"
                fontWeight={700}
              >
                سجل الصيانة
              </Typography>
            </Stack>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() =>
                setOpen(true)
              }
            >
              إضافة صيانة
            </Button>
          </Stack>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            height: 520,
            borderRadius: 4,
            border: "1px solid #E2E8F0",

            "& .MuiDataGrid-columnHeaders": {
              bgcolor: "#F8FAFC",
              fontWeight: 700,
            },
          }}
        >
          <DataGrid
            rows={maintenance}
            columns={columns}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
          />
        </Paper>
      </Stack>

      <AddMaintenanceDialog
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}