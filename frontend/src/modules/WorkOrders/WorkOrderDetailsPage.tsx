import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import ConfirmDialog from "../../components/dialogs/ConfirmDialog";
import EditWorkOrderDialog from "./components/EditWorkOrderDialog";

import { useWorkOrderStore } from "./store/workOrderStore";
import { useForkliftStore } from "../Forklifts/store/forkliftStore";

const WorkOrderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const loadWorkOrders = useWorkOrderStore(
    (state) => state.loadWorkOrders
  );

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const updateWorkOrder = useWorkOrderStore(
    (state) => state.updateWorkOrder
  );

  const deleteWorkOrder = useWorkOrderStore(
    (state) => state.deleteWorkOrder
  );

  const workOrder = useWorkOrderStore((state) =>
    state.getWorkOrderById(Number(id))
  );

  const forklift = useForkliftStore((state) =>
    workOrder
      ? state.getForkliftById(workOrder.forkliftId)
      : undefined
  );

  const estimatedCost = useMemo(
    () => workOrder?.estimatedCost ?? 0,
    [workOrder]
  );

  const actualCost = useMemo(
    () => workOrder?.actualCost ?? 0,
    [workOrder]
  );

  if (!workOrder) {
    return (
      <Box sx={{ p: 5 }}>
        <Typography variant="h5">
          أمر الصيانة غير موجود
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: 4,
        maxWidth: 1500,
        mx: "auto",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 4,
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
            >
              🔧 {workOrder.workOrderNo}
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
            >
              {workOrder.title}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              color="error"
              variant="contained"
              onClick={() => setDeleteOpen(true)}
            >
              حذف
            </Button>

            <Button
              variant="contained"
              onClick={() => setEditOpen(true)}
            >
              تعديل
            </Button>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الرافعة
            </Typography>

            <Typography>
              {forklift?.code} - {forklift?.brand}{" "}
              {forklift?.model}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الحالة
            </Typography>

            <Chip
              sx={{ mt: 1 }}
              color={
                workOrder.status === "COMPLETED"
                  ? "success"
                  : workOrder.status === "IN_PROGRESS"
                  ? "warning"
                  : workOrder.status === "OPEN"
                  ? "info"
                  : "default"
              }
              label={
                {
                  OPEN: "مفتوح",
                  IN_PROGRESS: "قيد التنفيذ",
                  COMPLETED: "مكتمل",
                  CANCELLED: "ملغي",
                }[workOrder.status]
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الأولوية
            </Typography>

            <Chip
              sx={{ mt: 1 }}
              color={
                workOrder.priority === "URGENT"
                  ? "secondary"
                  : workOrder.priority === "HIGH"
                  ? "error"
                  : workOrder.priority === "MEDIUM"
                  ? "warning"
                  : "success"
              }
              label={
                {
                  LOW: "منخفضة",
                  MEDIUM: "متوسطة",
                  HIGH: "عالية",
                  URGENT: "عاجلة",
                }[workOrder.priority]
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              تاريخ الفتح
            </Typography>

            <Typography>
              {workOrder.openedAt
                ? new Date(
                    workOrder.openedAt
                  ).toLocaleDateString("ar-SA")
                : "-"}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              التكلفة التقديرية
            </Typography>

            <Typography>
              {estimatedCost.toLocaleString()} ريال
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              التكلفة الفعلية
            </Typography>

            <Typography>
              {actualCost.toLocaleString()} ريال
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Typography fontWeight={700}>
              الوصف
            </Typography>

            <Typography mt={1}>
              {workOrder.description || "-"}
            </Typography>
          </Grid>
                  </Grid>

        <EditWorkOrderDialog
          open={editOpen}
          workOrder={workOrder}
          onClose={() => setEditOpen(false)}
          onSave={async (id, data) => {
            await updateWorkOrder(id, data);
            setEditOpen(false);
            await loadWorkOrders();
          }}
        />

        <ConfirmDialog
          open={deleteOpen}
          title="حذف أمر الصيانة"
          message="هل تريد حذف أمر الصيانة؟"
          confirmText="حذف"
          cancelText="إلغاء"
          onClose={() => setDeleteOpen(false)}
          onConfirm={async () => {
            await deleteWorkOrder(workOrder.id);
            navigate("/workorders");
          }}
        />
      </Paper>
    </Box>
  );
};

export default WorkOrderDetailsPage;