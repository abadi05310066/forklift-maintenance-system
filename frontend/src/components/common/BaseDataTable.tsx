import { Paper } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import {
  DataGrid,
  type DataGridProps,
  type GridColDef,
} from "@mui/x-data-grid";

type BaseDataTableProps = {
  rows: readonly any[];
  columns: GridColDef[];
  sx?: SxProps<Theme>;
} & Omit<DataGridProps, "rows" | "columns">;

export default function BaseDataTable({
  rows,
  columns,
  sx,
  ...props
}: BaseDataTableProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: 2,
        borderRadius: 4,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        ...sx,
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        disableRowSelectionOnClick
        pageSizeOptions={[10, 20, 50, 100]}
        initialState={{
          pagination: {
            paginationModel: {
              page: 0,
              pageSize: 10,
            },
          },
        }}
        sx={{
          border: 0,

          "& .MuiDataGrid-columnHeaders": {
            bgcolor: "grey.50",
            borderBottom: "1px solid",
            borderColor: "divider",
          },

          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 700,
            fontSize: 14,
          },

          "& .MuiDataGrid-cell": {
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
          },

          "& .MuiDataGrid-row": {
            transition: "background-color .2s ease",
          },

          "& .MuiDataGrid-row:hover": {
            bgcolor: "action.hover",
          },

          "& .MuiDataGrid-footerContainer": {
            borderTop: "1px solid",
            borderColor: "divider",
          },

          "& .MuiDataGrid-columnSeparator": {
            display: "none",
          },

          "& .MuiDataGrid-virtualScroller": {
            bgcolor: "background.paper",
          },

          "& .MuiDataGrid-cell:focus, \
& .MuiDataGrid-cell:focus-within, \
& .MuiDataGrid-columnHeader:focus, \
& .MuiDataGrid-columnHeader:focus-within": {
            outline: "none",
          },
        }}
        {...props}
      />
    </Paper>
  );
}