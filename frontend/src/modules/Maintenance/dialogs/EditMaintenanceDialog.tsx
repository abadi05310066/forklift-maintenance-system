import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  TextField,
} from "@mui/material";

import { useMaintenanceStore } from "../store/maintenanceStore";
import type { Maintenance } from "../store/maintenanceStore";

type EditMaintenanceDialogProps = {
  open: boolean;
  maintenance: Maintenance | null;
  onClose: () => void;
};

const EditMaintenanceDialog = ({
  open,
  maintenance,
  onClose,
}: EditMaintenanceDialogProps) => {
  const updateMaintenance = useMaintenanceStore(
    (state) => state.updateMaintenance
  );

  const [form, setForm] = useState({
    asset: "",
    type: "Preventive",
    priority: "Medium",
    status: "Open",
    technician: "",
    description: "",
    plannedDate: "",
  });

  useEffect(() => {
    if (!maintenance) return;

    setForm({
      asset: maintenance.asset,
      type: maintenance.type,
      priority: maintenance.priority,
      status: maintenance.status,
      technician: maintenance.technician,
      description: maintenance.description,
      plannedDate: maintenance.plannedDate,
    });
  }, [maintenance]);

  const handleChange =
    (field: keyof typeof form) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement
      >
    ) => {
      setForm((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSave = () => {
    if (!maintenance) return;

    updateMaintenance(maintenance.id, {
      asset: form.asset,
      type: form.type as any,
      priority: form.priority as any,
      status: form.status as any,
      technician: form.technician,
      description: form.description,
      plannedDate: form.plannedDate,
    });

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        تعديل أمر الصيانة
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="الأصل"
              value={form.asset}
              onChange={handleChange("asset")}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="نوع الصيانة"
              value={form.type}
              onChange={handleChange("type")}
            >
              <MenuItem value="Preventive">
                وقائية
              </MenuItem>
              <MenuItem value="Corrective">
                تصحيحية
              </MenuItem>
              <MenuItem value="Emergency">
                طارئة
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="الأولوية"
              value={form.priority}
              onChange={handleChange("priority")}
            >
              <MenuItem value="Low">
                منخفضة
              </MenuItem>
              <MenuItem value="Medium">
                متوسطة
              </MenuItem>
              <MenuItem value="High">
                عالية
              </MenuItem>
              <MenuItem value="Critical">
                حرجة
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="الحالة"
              value={form.status}
              onChange={handleChange("status")}
            >
              <MenuItem value="Open">
                مفتوح
              </MenuItem>
              <MenuItem value="In Progress">
                قيد التنفيذ
              </MenuItem>
              <MenuItem value="Completed">
                مكتمل
              </MenuItem>
              <MenuItem value="Cancelled">
                ملغي
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="الفني"
              value={form.technician}
              onChange={handleChange("technician")}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="الوصف"
              value={form.description}
              onChange={handleChange("description")}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              type="date"
              label="تاريخ التنفيذ"
              InputLabelProps={{
                shrink: true,
              }}
              value={form.plannedDate}
              onChange={handleChange("plannedDate")}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          إلغاء
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          حفظ التعديلات
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditMaintenanceDialog;