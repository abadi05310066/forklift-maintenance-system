import { useMemo, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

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

  const [editOpen, setEditOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const updateWorkOrder =
    useWorkOrderStore(
      (state) => state.updateWorkOrder
    );

  const deleteWorkOrder =
  useWorkOrderStore(
    (state) => state.deleteWorkOrder
  );

const closeWorkOrder =
  useWorkOrderStore(
    (state) => state.closeWorkOrder
  );

  const workOrder = useWorkOrderStore(
    (state) =>
      state.getWorkOrderById(Number(id))
  );

  const forklift = useForkliftStore(
    (state) =>
      workOrder
        ? state.getForkliftById(
            workOrder.forkliftId
          )
        : undefined
  );

  const totalCost = useMemo(() => {
    if (!workOrder) return 0;

    return (
      workOrder.laborCost +
      workOrder.sparePartsCost +
      workOrder.externalCost
    );
  }, [workOrder]);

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
              🔧 {workOrder.orderNumber}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              {workOrder.title}
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={2}
          >
            <Button
              color="error"
              variant="contained"
              onClick={() =>
                setDeleteOpen(true)
              }
            >
              حذف
            </Button>

            <Button
              variant="contained"
              onClick={() =>
                setEditOpen(true)
              }
            >
              تعديل
            </Button>

            <Button
  color="success"
  variant="contained"
  disabled={
    workOrder.status === "Completed"
  }
  onClick={() =>
    closeWorkOrder(workOrder.id)
  }
>
  {workOrder.status === "Completed"
    ? "تم الإغلاق"
    : "إغلاق الأمر"}
</Button>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 4 }} />

        <Grid
          container
          spacing={3}
        >          <Grid item xs={12} md={6}>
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
              الفني
            </Typography>

            <Typography>
              {workOrder.technician || "-"}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الأولوية
            </Typography>

            <Chip
              sx={{ mt: 1 }}
              label={workOrder.priority}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الحالة
            </Typography>

            <Chip
              sx={{ mt: 1 }}
              color={
                workOrder.status === "Completed"
                  ? "success"
                  : workOrder.status === "Cancelled"
                  ? "error"
                  : "warning"
              }
              label={workOrder.status}
            />
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography fontWeight={700}>
              تكلفة العمالة
            </Typography>

            <Typography>
              {workOrder.laborCost.toLocaleString()} ريال
            </Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography fontWeight={700}>
              قطع الغيار
            </Typography>

            <Typography>
              {workOrder.sparePartsCost.toLocaleString()} ريال
            </Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography fontWeight={700}>
              تكلفة خارجية
            </Typography>

            <Typography>
              {workOrder.externalCost.toLocaleString()} ريال
            </Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography fontWeight={700}>
              الإجمالي
            </Typography>

            <Typography
              color="primary"
              fontWeight={700}
            >
              {totalCost.toLocaleString()} ريال
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Typography fontWeight={700}>
              وصف العمل
            </Typography>

            <Typography mt={1}>
              {workOrder.description}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography fontWeight={700}>
              الملاحظات
            </Typography>

            <Typography mt={1}>
              {workOrder.notes || "-"}
            </Typography>
          </Grid>

                  </Grid>

        <EditWorkOrderDialog
          open={editOpen}
          workOrder={workOrder}
          onClose={() =>
            setEditOpen(false)
          }
          onSave={updateWorkOrder}
        />

        <ConfirmDialog
          open={deleteOpen}
          title="حذف أمر الصيانة"
          message="هل أنت متأكد من حذف أمر الصيانة؟ لا يمكن التراجع عن هذه العملية."
          confirmText="حذف"
          cancelText="إلغاء"
          onClose={() =>
            setDeleteOpen(false)
          }
          onConfirm={() => {
            deleteWorkOrder(workOrder.id);
            navigate("/workorders");
          }}
        />
      </Paper>
    </Box>
  );
};

export default WorkOrderDetailsPage;