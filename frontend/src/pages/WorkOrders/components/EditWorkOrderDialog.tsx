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
  workOrder: WorkOrder | null;
  onClose: () => void;
  onSave: (workOrder: WorkOrder) => void;
};

const EditWorkOrderDialog = ({
  open,
  workOrder,
  onClose,
  onSave,
}: Props) => {
  const forklifts = useForkliftStore(
    (state) => state.forklifts
  );

  const [form, setForm] =
    useState<WorkOrder | null>(null);

  useEffect(() => {
    if (workOrder) {
      setForm(workOrder);
    }
  }, [workOrder]);

  if (!form) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        تعديل أمر الصيانة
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
              value={form.forkliftId}
              onChange={(e) =>
                setForm({
                  ...form,
                  forkliftId: Number(
                    e.target.value
                  ),
                })
              }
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
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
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
                  description:
                    e.target.value,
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
              onChange={(e) =>
                setForm({
                  ...form,
                  priority:
                    e.target.value as any,
                })
              }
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
              label="الفني"
              value={form.technician}
              onChange={(e) =>
                setForm({
                  ...form,
                  technician:
                    e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="number"
              label="تكلفة العمالة"
              value={form.laborCost}
              onChange={(e) =>
                setForm({
                  ...form,
                  laborCost: Number(
                    e.target.value
                  ),
                })
              }
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="number"
              label="قطع الغيار"
              value={form.sparePartsCost}
              onChange={(e) =>
                setForm({
                  ...form,
                  sparePartsCost: Number(
                    e.target.value
                  ),
                })
              }
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              type="number"
              label="تكلفة خارجية"
              value={form.externalCost}
              onChange={(e) =>
                setForm({
                  ...form,
                  externalCost: Number(
                    e.target.value
                  ),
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
          onClick={() => {
            onSave({
              ...form,
              totalCost:
                form.laborCost +
                form.sparePartsCost +
                form.externalCost,
            });

            onClose();
          }}
        >
          حفظ التعديلات
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditWorkOrderDialog;