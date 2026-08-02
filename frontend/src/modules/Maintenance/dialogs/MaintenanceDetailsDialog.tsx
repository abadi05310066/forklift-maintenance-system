import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Typography,
  Divider,
  Chip,
} from "@mui/material";

import type { Maintenance } from "../store/maintenanceStore";

type MaintenanceDetailsDialogProps = {
  open: boolean;
  maintenance: Maintenance | null;
  onClose: () => void;
};

const MaintenanceDetailsDialog = ({
  open,
  maintenance,
  onClose,
}: MaintenanceDetailsDialogProps) => {
  if (!maintenance) return null;

  const statusColor =
    maintenance.status === "Completed"
      ? "success"
      : maintenance.status === "Open"
      ? "warning"
      : maintenance.status === "In Progress"
      ? "info"
      : "default";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        تفاصيل أمر الصيانة
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              رقم أمر الصيانة
            </Typography>

            <Typography>
              {maintenance.workOrder}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الأصل
            </Typography>

            <Typography>
              {maintenance.asset}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              نوع الصيانة
            </Typography>

            <Typography>
              {maintenance.type}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الأولوية
            </Typography>

            <Typography>
              {maintenance.priority}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الحالة
            </Typography>

            <Chip
              label={maintenance.status}
              color={statusColor as any}
              size="small"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              الفني المسؤول
            </Typography>

            <Typography>
              {maintenance.technician}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Typography fontWeight={700}>
              وصف العمل
            </Typography>

            <Typography sx={{ mt: 1 }}>
              {maintenance.description}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              تاريخ التنفيذ
            </Typography>

            <Typography>
              {maintenance.plannedDate}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700}>
              تاريخ الإنشاء
            </Typography>

            <Typography>
              {new Date(
                maintenance.createdAt
              ).toLocaleString()}
            </Typography>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          onClick={onClose}
        >
          إغلاق
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MaintenanceDetailsDialog;