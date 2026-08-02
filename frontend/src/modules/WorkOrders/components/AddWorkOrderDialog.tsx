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

import { useForkliftStore } from "../../Forklifts/store/forkliftStore";
import type { WorkOrder } from "../types/workOrder";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (workOrder: Partial<WorkOrder>) => void;
};

type FormErrors = {
  forkliftId: string;
  title: string;
  priority: string;
  status: string;
};

const AddWorkOrderDialog = ({
  open,
  onClose,
  onSave,
}: Props) => {
  const forklifts = useForkliftStore(
    (state) => state.forklifts
  );

  const [form, setForm] =
    useState<Partial<WorkOrder>>({
      forkliftId: undefined,
      title: "",
      description: "",
      priority: "MEDIUM",
      status: "OPEN",
      estimatedCost: 0,
      actualCost: 0,
    });

  const [errors, setErrors] =
    useState<FormErrors>({
      forkliftId: "",
      title: "",
      priority: "",
      status: "",
    });

  useEffect(() => {
    if (!open) return;

    setErrors({
      forkliftId: "",
      title: "",
      priority: "",
      status: "",
    });

    setForm({
      forkliftId: forklifts[0]?.id,
      title: "",
      description: "",
      priority: "MEDIUM",
      status: "OPEN",
      estimatedCost: 0,
      actualCost: 0,
    });
  }, [open, forklifts]);

  const validate = () => {
    const newErrors = {
      forkliftId: "",
      title: "",
      priority: "",
      status: "",
    };

    let valid = true;

    if (!form.forkliftId) {
      newErrors.forkliftId =
        "يرجى اختيار الرافعة";
      valid = false;
    }

    if (!form.title?.trim()) {
      newErrors.title =
        "يرجى إدخال عنوان أمر الصيانة";
      valid = false;
    }

    if (!form.priority) {
      newErrors.priority =
        "يرجى اختيار الأولوية";
      valid = false;
    }

    if (!form.status) {
      newErrors.status =
        "يرجى اختيار الحالة";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSave = () => {
    if (!validate()) return;

    onSave({
  ...form,
  estimatedCost: Number(form.estimatedCost ?? 0),
  actualCost: Number(form.actualCost ?? 0),
});

    setErrors({
      forkliftId: "",
      title: "",
      priority: "",
      status: "",
    });

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        إنشاء أمر صيانة
      </DialogTitle>

      <DialogContent>
        <Grid
          container
          spacing={2}
          sx={{ mt: 1 }}
        >
                    <Grid item xs={12}>
            <TextField
              fullWidth
              select
              label="الرافعة"
              value={form.forkliftId ?? ""}
              error={!!errors.forkliftId}
              helperText={errors.forkliftId}
              onChange={(e) => {
                setForm({
                  ...form,
                  forkliftId: Number(e.target.value),
                });

                if (errors.forkliftId) {
                  setErrors({
                    ...errors,
                    forkliftId: "",
                  });
                }
              }}
            >
              {forklifts.map((item) => (
                <MenuItem
                  key={item.id}
                  value={item.id}
                >
                  {item.code} - {item.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="عنوان أمر الصيانة"
              value={form.title}
              error={!!errors.title}
              helperText={errors.title}
              onChange={(e) => {
                setForm({
                  ...form,
                  title: e.target.value,
                });

                if (errors.title) {
                  setErrors({
                    ...errors,
                    title: "",
                  });
                }
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="الوصف"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              select
              label="الأولوية"
              value={form.priority}
              error={!!errors.priority}
              helperText={errors.priority}
              onChange={(e) => {
                setForm({
                  ...form,
                  priority: e.target.value as
                    | "LOW"
                    | "MEDIUM"
                    | "HIGH"
                    | "URGENT",
                });

                if (errors.priority) {
                  setErrors({
                    ...errors,
                    priority: "",
                  });
                }
              }}
            >
              <MenuItem value="LOW">
                منخفضة
              </MenuItem>

              <MenuItem value="MEDIUM">
                متوسطة
              </MenuItem>

              <MenuItem value="HIGH">
                عالية
              </MenuItem>

              <MenuItem value="URGENT">
                عاجلة
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              select
              label="الحالة"
              value={form.status}
              error={!!errors.status}
              helperText={errors.status}
              onChange={(e) => {
                setForm({
                  ...form,
                  status: e.target.value as
                    | "OPEN"
                    | "IN_PROGRESS"
                    | "COMPLETED"
                    | "CANCELLED",
                });

                if (errors.status) {
                  setErrors({
                    ...errors,
                    status: "",
                  });
                }
              }}
            >
              <MenuItem value="OPEN">
                مفتوح
              </MenuItem>

              <MenuItem value="IN_PROGRESS">
                قيد التنفيذ
              </MenuItem>

              <MenuItem value="COMPLETED">
                مكتمل
              </MenuItem>

              <MenuItem value="CANCELLED">
                ملغي
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              type="number"
              label="التكلفة التقديرية"
              value={form.estimatedCost ?? 0}
              onChange={(e) =>
                setForm({
                  ...form,
                  estimatedCost:
  e.target.value === ""
    ? 0
    : Number(e.target.value),
                })
              }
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

export default AddWorkOrderDialog;
