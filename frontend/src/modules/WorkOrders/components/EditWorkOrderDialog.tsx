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
  onSave: (
    id: number,
    workOrder: Partial<WorkOrder>
  ) => void;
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
    useState<Partial<WorkOrder>>({});

  useEffect(() => {
    if (workOrder) {
      setForm(workOrder);
    }
  }, [workOrder]);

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
              label="العنوان"
              value={form.title ?? ""}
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
              value={form.description ?? ""}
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
              value={form.priority ?? "Medium"}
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
              value={
                form.estimatedCost ?? 0
              }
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
            if (workOrder) {
              console.log("FORM:", form);

onSave(workOrder.id, form);
              onSave(workOrder.id, form);
            }
          }}
        >
          حفظ
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditWorkOrderDialog;