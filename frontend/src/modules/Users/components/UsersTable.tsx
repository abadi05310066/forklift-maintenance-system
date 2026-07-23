import {
  Chip,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import type { GridColDef } from "@mui/x-data-grid";

import BaseDataTable from "../../../components/common/BaseDataTable";
import type { User } from "../types/user";
import { UserStatus } from "../types/user";

interface UsersTableProps {
  rows: User[];
  onView: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export default function UsersTable({
  rows,
  onView,
  onEdit,
  onDelete,
}: UsersTableProps) {
  const columns: GridColDef[] = [
    {
      field: "employeeNo",
      headerName: "الرقم الوظيفي",
      flex: 1,
      minWidth: 120,
    },
    {
      field: "fullName",
      headerName: "الاسم",
      flex: 1.5,
      minWidth: 180,
    },
    {
      field: "username",
      headerName: "اسم المستخدم",
      flex: 1.2,
      minWidth: 150,
    },
    {
      field: "role",
      headerName: "الصلاحية",
      flex: 1.2,
      minWidth: 160,
    },
    {
      field: "status",
      headerName: "الحالة",
      width: 120,
      renderCell: (params) => {
        const status = params.value as User["status"];

        const color =
          status === UserStatus.Active
            ? "success"
            : status === UserStatus.Inactive
            ? "default"
            : "warning";

        const label =
          status === UserStatus.Active
            ? "نشط"
            : status === UserStatus.Inactive
            ? "غير نشط"
            : "موقوف";

        return <Chip label={label} color={color} size="small" />;
      },
    },
    {
      field: "actions",
      headerName: "الإجراءات",
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="عرض">
            <IconButton
              size="small"
              onClick={() => onView(params.row)}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="تعديل">
            <IconButton
              size="small"
              onClick={() => onEdit(params.row)}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="حذف">
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(params.row)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <BaseDataTable
      rows={rows}
      columns={columns}
      getRowId={(row) => row.id}
    />
  );
}