import {

  DownloadRounded,
  InsertDriveFileRounded,
  PictureAsPdfRounded,
  UploadFileRounded,
  VisibilityRounded,
} from "@mui/icons-material";

import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

const rows = [
  {
    id: 1,
    name: "دليل التشغيل.pdf",
    type: "PDF",
    size: "2.3 MB",
    uploadedBy: "Ahmed",
    date: "05-08-2026",
  },
  {
    id: 2,
    name: "فاتورة الشراء.pdf",
    type: "PDF",
    size: "850 KB",
    uploadedBy: "Mohammed",
    date: "22-07-2026",
  },
  {
    id: 3,
    name: "شهادة الفحص.xlsx",
    type: "Excel",
    size: "340 KB",
    uploadedBy: "Admin",
    date: "18-07-2026",
  },
];

const columns: GridColDef[] = [
  {
    field: "name",
    headerName: "اسم الملف",
    flex: 2,
    renderCell: ({ value }) => (
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
      >
        <InsertDriveFileRounded color="primary" />
        <Typography fontWeight={600}>
          {value}
        </Typography>
      </Stack>
    ),
  },
  {
    field: "type",
    headerName: "النوع",
    flex: 1,
    renderCell: ({ value }) => (
      <Chip
        icon={<PictureAsPdfRounded />}
        label={value}
        size="small"
        color={
          value === "PDF"
            ? "error"
            : "success"
        }
      />
    ),
  },
  {
    field: "size",
    headerName: "الحجم",
    flex: 1,
  },
  {
    field: "uploadedBy",
    headerName: "رفع بواسطة",
    flex: 1,
  },
  {
    field: "date",
    headerName: "التاريخ",
    flex: 1,
  },
  {
    field: "actions",
    headerName: "الإجراءات",
    flex: 1,
    sortable: false,
    renderCell: () => (
      <Stack direction="row">
        <IconButton color="primary">
          <VisibilityRounded />
        </IconButton>

        <IconButton color="success">
          <DownloadRounded />
        </IconButton>
      </Stack>
    ),
  },
];

export default function DocumentsTab() {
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
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              variant="h6"
              fontWeight={700}
            >
              المستندات
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
            >
              جميع الملفات المرتبطة بهذه الرافعة.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<UploadFileRounded />}
          >
            رفع ملف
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