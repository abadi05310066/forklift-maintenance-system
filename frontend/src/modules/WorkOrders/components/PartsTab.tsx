import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";

import BaseDataTable from "../../../components/common/BaseDataTable";

import type { GridColDef } from "@mui/x-data-grid";

type PartItem = {
  id: number;
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
  source: "STOCK" | "EXTERNAL";
};

const rows: PartItem[] = [
  {
    id: 1,
    name: "فلتر زيت",
    quantity: 1,
    unitPrice: 80,
    total: 80,
    source: "STOCK",
  },
  {
    id: 2,
    name: "زيت محرك",
    quantity: 4,
    unitPrice: 45,
    total: 180,
    source: "STOCK",
  },
  {
    id: 3,
    name: "خرطوم هيدروليك",
    quantity: 1,
    unitPrice: 220,
    total: 220,
    source: "EXTERNAL",
  },
];

const columns: GridColDef[] = [
  {
    field: "name",
    headerName: "قطعة الغيار",
    flex: 2,
  },
  {
    field: "quantity",
    headerName: "الكمية",
    width: 120,
  },
  {
    field: "unitPrice",
    headerName: "سعر الوحدة",
    width: 140,
    valueFormatter: ({ value }) =>
      `${Number(value).toLocaleString()} ريال`,
  },
  {
    field: "total",
    headerName: "الإجمالي",
    width: 150,
    valueFormatter: ({ value }) =>
      `${Number(value).toLocaleString()} ريال`,
  },
  {
    field: "source",
    headerName: "المصدر",
    width: 170,
    renderCell: (params) =>
      params.value === "STOCK" ? (
        <Chip
          label="من المخزون"
          color="success"
          size="small"
        />
      ) : (
        <Chip
          label="خارج المخزون"
          color="warning"
          size="small"
        />
      ),
  },
];

export default function PartsTab() {
  return (
    <Stack spacing={3}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography
          variant="h6"
          fontWeight={700}
        >
          قطع الغيار
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
        >
          إضافة قطعة
        </Button>
      </Stack>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: "1px solid #E2E8F0",
        }}
      >
        <BaseDataTable
          rows={rows}
          columns={columns}
        />
      </Paper>

      <Box textAlign="right">
        <Typography
          variant="h6"
          fontWeight={700}
        >
          إجمالي تكلفة قطع الغيار:
          {" "}
          {rows
            .reduce(
              (sum, item) => sum + item.total,
              0
            )
            .toLocaleString()}
          {" "}
          ريال
        </Typography>
      </Box>
    </Stack>
  );
}