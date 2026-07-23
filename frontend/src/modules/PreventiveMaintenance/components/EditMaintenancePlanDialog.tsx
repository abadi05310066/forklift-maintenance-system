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

import { useMaintenancePlanStore } from "../store/maintenancePlanStore";
import { useForkliftStore } from "../../Forklifts/store/forkliftStore";

import type { MaintenancePlan } from "../types/maintenancePlan";

type Props = {
  open: boolean;
  plan: MaintenancePlan | null;
  onClose: () => void;
};

const EditMaintenancePlanDialog = ({
  open,
  plan,
  onClose,
}: Props) => {
  const updatePlan =
    useMaintenancePlanStore(
      (state) => state.updatePlan
    );

  const forklifts =
    useForkliftStore(
      (state) => state.forklifts
    );

  const [form, setForm] =
    useState<MaintenancePlan | null>(
      null
    );

  useEffect(() => {
    if (plan) {
      setForm(plan);
    }
  }, [plan]);

  if (!form) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        تعديل خطة الصيانة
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
              label="اسم الخطة"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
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

          <Grid item xs={12}>
            <TextField
              fullWidth
              select
              label="الرافعات"
              value={form.forkliftIds}
              SelectProps={{
                multiple: true,
                renderValue: (selected) =>
                  (selected as number[])
                    .map((id) => {
                      const forklift =
                        forklifts.find(
                          (f) =>
                            f.id === id
                        );

                      return forklift
                        ? `${forklift.code} - ${forklift.brand} ${forklift.model}`
                        : id;
                    })
                    .join(" , "),
              }}
              onChange={(e) =>
                setForm({
                  ...form,
                  forkliftIds: (
                    e.target
                      .value as unknown as string[]
                  ).map(Number),
                })
              }
            >
              {forklifts.map(
                (forklift) => (
                  <MenuItem
                    key={forklift.id}
                    value={forklift.id}
                  >
                    {forklift.code} -{" "}
                    {forklift.brand}{" "}
                    {forklift.model}
                  </MenuItem>
                )
              )}
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              select
              label="نوع الخطة"
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type:
                    e.target.value as
                      | "Hours"
                      | "Days",
                })
              }
            >
              <MenuItem value="Hours">
                ساعات التشغيل
              </MenuItem>

              <MenuItem value="Days">
                أيام
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              type="number"
              label="التكرار"
              value={form.interval}
              onChange={(e) =>
                setForm({
                  ...form,
                  interval: Number(
                    e.target.value
                  ),
                })
              }
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              type="number"
              label="تنبيه قبل"
              value={form.alertBefore}
              onChange={(e) =>
                setForm({
                  ...form,
                  alertBefore: Number(
                    e.target.value
                  ),
                })
              }
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              type="number"
              label="الوقت التقديري (ساعة)"
              value={form.estimatedHours}
              onChange={(e) =>
                setForm({
                  ...form,
                  estimatedHours:
                    Number(
                      e.target.value
                    ),
                })
              }
            />
          </Grid>

          <Grid item xs={12}>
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

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="الملاحظات"
              value={form.notes}
              onChange={(e) =>
                setForm({
                  ...form,
                  notes:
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
            updatePlan(form);
            onClose();
          }}
        >
          حفظ
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditMaintenancePlanDialog;