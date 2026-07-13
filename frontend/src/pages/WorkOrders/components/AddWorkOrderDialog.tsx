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

import { useForkliftStore } from "../../Forklifts/store/forkliftStore";
import type { WorkOrder } from "../types/workOrder";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (workOrder: WorkOrder) => void;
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
    useState<WorkOrder>({
      id: Date.now(),

      orderNumber: `WO-${Date.now()}`,

      forkliftId: 0,

      title: "",

      description: "",

      priority: "Medium",

      status: "Open",

      technician: "",

      createdDate: new Date()
        .toISOString()
        .substring(0, 10),

      estimatedHours: 0,

      actualHours: 0,

      laborCost: 0,

      sparePartsCost: 0,

      externalCost: 0,

      totalCost: 0,

      notes: "",
    });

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
          حفظ
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddWorkOrderDialog;