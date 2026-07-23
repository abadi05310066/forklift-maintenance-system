import { Paper } from "@mui/material";
import {
  DataGrid,
  type DataGridProps,
  type GridColDef,
} from "@mui/x-data-grid";

type BaseDataTableProps = {
  rows: readonly any[];
  columns: GridColDef[];
} & Omit<DataGridProps, "rows" | "columns">;

export default function BaseDataTable({
  rows,
  columns,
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
            bgcolor: "#F8FAFC",
            borderBottom: "1px solid #E5E7EB",
          },

          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 700,
            fontSize: 14,
          },

          "& .MuiDataGrid-cell": {
            borderColor: "#F1F5F9",
            display: "flex",
            alignItems: "center",
          },

          "& .MuiDataGrid-row": {
            transition: "all .2s ease",
          },

          "& .MuiDataGrid-row:hover": {
            bgcolor: "#F8FAFC",
          },

          "& .MuiDataGrid-footerContainer": {
            borderTop: "1px solid #E5E7EB",
          },

          "& .MuiDataGrid-columnSeparator": {
            display: "none",
          },

          "& .MuiDataGrid-virtualScroller": {
            bgcolor: "#FFFFFF",
          },

          "& .MuiDataGrid-cell:focus": {
            outline: "none",
          },

          "& .MuiDataGrid-columnHeader:focus": {
            outline: "none",
          },

          "& .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },

          "& .MuiDataGrid-columnHeader:focus-within": {
            outline: "none",
          },
        }}
        {...props}
      />
    </Paper>
  );
}