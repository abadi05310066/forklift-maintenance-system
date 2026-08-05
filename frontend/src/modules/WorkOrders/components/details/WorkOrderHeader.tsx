import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import type {
  WorkOrderPriority,
  WorkOrderStatus,
} from "../../types/workOrder";

type Props = {
  workOrderNo: string;
  title: string;
  status: WorkOrderStatus;
  priority: WorkOrderPriority;

  onEdit: () => void;
  onDelete: () => void;
};

const statusLabel: Record<WorkOrderStatus, string> = {
  OPEN: "مفتوح",
  IN_PROGRESS: "قيد التنفيذ",
  
  COMPLETED: "مكتمل",
  CANCELLED: "ملغي",
};

const priorityLabel: Record<WorkOrderPriority, string> = {
  LOW: "منخفضة",
  MEDIUM: "متوسطة",
  HIGH: "عالية",
  URGENT: "عاجلة",
};

export default function WorkOrderHeader({
  workOrderNo,
  title,
  status,
  priority,
  onEdit,
  onDelete,
}: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 4,
        border: "1px solid #E2E8F0",
        mb: 3,
      }}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        justifyContent="space-between"
        spacing={3}
      >
        <Box>
          <Typography
            variant="overline"
            color="text.secondary"
          >
            أمر العمل
          </Typography>

          <Typography
            variant="h4"
            fontWeight={700}
          >
            {workOrderNo}
          </Typography>

          <Typography
            mt={1}
            color="text.secondary"
          >
            {title}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            mt={2}
          >
            <Chip
              color={
                status === "COMPLETED"
                  ? "success"
                  : status === "IN_PROGRESS"
                  
                  
                  ? "secondary"
                  : status === "OPEN"
                  ? "info"
                  : "default"
              }
              label={statusLabel[status]}
            />

            <Chip
              color={
                priority === "URGENT"
                  ? "secondary"
                  : priority === "HIGH"
                  ? "error"
                  : priority === "MEDIUM"
                  ? "warning"
                  : "success"
              }
              label={priorityLabel[priority]}
            />
          </Stack>
        </Box>

        <Stack
          direction="row"
          spacing={2}
          alignSelf={{
            xs: "stretch",
            md: "flex-start",
          }}
        >
          <Button
            variant="contained"
            startIcon={<EditRoundedIcon />}
            onClick={onEdit}
          >
            تعديل
          </Button>

          <Button
            color="error"
            variant="outlined"
            startIcon={<DeleteRoundedIcon />}
            onClick={onDelete}
          >
            حذف
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}