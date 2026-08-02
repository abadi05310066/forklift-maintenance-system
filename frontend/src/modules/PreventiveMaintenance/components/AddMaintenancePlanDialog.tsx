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

import { useMaintenancePlanStore } from "../store/maintenancePlanStore";
import { useForkliftStore } from "../../Forklifts/store/forkliftStore";

import type { MaintenancePlan } from "../types/maintenancePlan";

type Props = {
  open: boolean;
  onClose: () => void;
};

const AddMaintenancePlanDialog = ({
  open,
  onClose,
}: Props) => {
  const addPlan =
    useMaintenancePlanStore(
      (state) => state.addPlan
    );

  const forklifts =
    useForkliftStore(
      (state) => state.forklifts
    );

  const [name, setName] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [forkliftIds, setForkliftIds] =
    useState<number[]>([]);

  const [type, setType] =
    useState<"Hours" | "Days">(
      "Hours"
    );

  const [interval, setInterval] =
    useState(250);

  const [alertBefore, setAlertBefore] =
    useState(20);

  const [estimatedHours, setEstimatedHours] =
    useState(2);

  const [estimatedCost, setEstimatedCost] =
    useState(0);

  const handleSave = () => {
    const plan: MaintenancePlan = {
      id: Date.now(),

      name,

      description,

      forkliftIds,

      type,

      interval,

      alertBefore,

      status: "Active",

      estimatedHours,

      estimatedCost,

      lastExecutionDate: undefined,

      nextExecutionDate: undefined,
checklist: [],
      createdDate: new Date()
        .toISOString()
        .substring(0, 10),

      notes: "",
    };

    addPlan(plan);

    setName("");
    setDescription("");
    setForkliftIds([]);
    setType("Hours");
    setInterval(250);
    setAlertBefore(20);
    setEstimatedHours(2);
    setEstimatedCost(0);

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
        إضافة خطة صيانة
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
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="الوصف"
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              select
              label="الرافعات"
              value={forkliftIds}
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
                setForkliftIds(
                  (
                    e.target
                      .value as unknown as string[]
                  ).map(Number)
                )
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
              value={type}
              onChange={(e) =>
                setType(
                  e.target.value as
                    | "Hours"
                    | "Days"
                )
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
              value={interval}
              onChange={(e) =>
                setInterval(
                  Number(
                    e.target.value
                  )
                )
              }
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              type="number"
              label="تنبيه قبل"
              value={alertBefore}
              onChange={(e) =>
                setAlertBefore(
                  Number(
                    e.target.value
                  )
                )
              }
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              fullWidth
              type="number"
              label="الوقت التقديري (ساعة)"
              value={estimatedHours}
              onChange={(e) =>
                setEstimatedHours(
                  Number(
                    e.target.value
                  )
                )
              }
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              type="number"
              label="التكلفة التقديرية"
              value={estimatedCost}
              onChange={(e) =>
                setEstimatedCost(
                  Number(
                    e.target.value
                  )
                )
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

export default AddMaintenancePlanDialog;