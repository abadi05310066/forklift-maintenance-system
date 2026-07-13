import {
  Avatar,
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { DataGrid } from "@mui/x-data-grid";
import type {
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";

import type { Forklift } from "../types/forklift";

type Props = {
  forklifts: Forklift[];
};

const ForkliftsTable = ({
  forklifts,
}: Props) => {
  const navigate = useNavigate();

  const columns: GridColDef[] = [
    {
      field: "image",
      headerName: "",
      width: 80,
      sortable: false,
      renderCell: () => (
        <Avatar
          sx={{
            width: 42,
            height: 42,
            bgcolor: "#0F4C81",
            fontWeight: 700,
          }}
        >
          🚜
        </Avatar>
      ),
    },

    {
      field: "code",
      headerName: "رقم الرافعة",
      flex: 1,
    },

    {
      field: "brand",
      headerName: "الشركة",
      flex: 1,
    },

    {
      field: "model",
      headerName: "الموديل",
      flex: 1,
    },

    {
      field: "department",
      headerName: "القسم",
      flex: 1,
    },

    {
      field: "operatingHours",
      headerName: "ساعات التشغيل",
      flex: 1,
      renderCell: (
        params: GridRenderCellParams
      ) => (
        <Typography fontWeight={600}>
          {Number(
            params.value
          ).toLocaleString()} ساعة
        </Typography>
      ),
    },

    {
      field: "healthScore",
      headerName: "Health",
      flex: 1.2,
      renderCell: (
        params: GridRenderCellParams
      ) => {
        const value = Number(params.value);

        let color:
          | "success"
          | "warning"
          | "error" = "success";

        if (value < 80) color = "warning";
        if (value < 60) color = "error";

        return (
          <Box sx={{ width: "100%", mt: 1 }}>
            <Typography
              variant="caption"
              fontWeight={700}
            >
              {value}%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={value}
              color={color}
              sx={{
                mt: 0.5,
                height: 8,
                borderRadius: 5,
              }}
            />
          </Box>
        );
      },
    },

    {
      field: "status",
      headerName: "الحالة",
      flex: 1,
      renderCell: (
        params: GridRenderCellParams
      ) => {
        switch (params.value) {
          case "Working":
            return (
              <Chip
                label="تعمل"
                color="success"
                size="small"
              />
            );

          case "Maintenance":
            return (
              <Chip
                label="صيانة"
                color="warning"
                size="small"
              />
            );

          default:
            return (
              <Chip
                label="متوقفة"
                color="error"
                size="small"
              />
            );
        }
      },
    },

    {
      field: "actions",
      headerName: "",
      width: 130,
      sortable: false,
      renderCell: (
        params: GridRenderCellParams
      ) => (
        <Stack direction="row">
          <Button
            size="small"
            variant="contained"
            startIcon={<VisibilityIcon />}
            onClick={() =>
              navigate(
                `/forklifts/${params.row.id}`
              )
            }
          >
            فتح
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Paper
      elevation={3}
      sx={{
        mt: 3,
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <DataGrid
        rows={forklifts}
        columns={columns}
        autoHeight
        pageSizeOptions={[10, 20, 50]}
        disableRowSelectionOnClick
        sx={{
          border: 0,

          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#F5F7FA",
            fontWeight: 700,
          },

          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#F8FAFC",
          },
        }}
      />
    </Paper>
  );
};

export default ForkliftsTable;