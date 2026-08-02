import { useState } from "react";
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

type AddMaintenanceDialogProps = {
  open: boolean;
  onClose: () => void;
};

const AddMaintenanceDialog = ({
  open,
  onClose,
}: AddMaintenanceDialogProps) => {
  const maintenances = useMaintenanceStore(
    (state) => state.maintenances
  );

  const addMaintenance = useMaintenanceStore(
    (state) => state.addMaintenance
  );

  const initialForm = {
    asset: "",
    type: "Preventive",
    priority: "Medium",
    technician: "",
    description: "",
    plannedDate: "",
  };

  const [form, setForm] = useState(initialForm);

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
    const workOrder = `WO-${String(
      maintenances.length + 1
    ).padStart(4, "0")}`;

    addMaintenance({
  workOrder,
  asset: form.asset,
  type: form.type as
    | "Preventive"
    | "Corrective"
    | "Emergency",
  priority: form.priority as
    | "Low"
    | "Medium"
    | "High"
    | "Critical",
  status: "Open",
  technician: form.technician,
  description: form.description,
  plannedDate: form.plannedDate,
});

    setForm(initialForm);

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
        إضافة أمر صيانة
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
              fullWidth
              select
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
              fullWidth
              select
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
              fullWidth
              label="الفني المسؤول"
              value={form.technician}
              onChange={handleChange("technician")}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="وصف العمل"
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
          حفظ
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddMaintenanceDialog;