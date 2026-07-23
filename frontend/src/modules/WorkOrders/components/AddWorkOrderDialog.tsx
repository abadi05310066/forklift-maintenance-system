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
    priority: "Medium",
    status: "Open",
    estimatedCost: 0,
    actualCost: 0,
  });

  useEffect(() => {
  if (open) {
    setForm({
      forkliftId: forklifts[0]?.id,
      title: "",
      description: "",
      priority: "Medium",
      status: "Open",
      estimatedCost: 0,
      actualCost: 0,
    });
  }
}, [open, forklifts]);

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
                    e.target.value as
                      | "Low"
                      | "Medium"
                      | "High",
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
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              label="التكلفة التقديرية"
              value={form.estimatedCost}
              onChange={(e) =>
                setForm({
                  ...form,
                  estimatedCost:
                    Number(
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
            onSave(form);
          }}
        >
          حفظ
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddWorkOrderDialog;