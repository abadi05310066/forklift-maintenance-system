import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import { useMemo, useState } from "react";

import { usePreventiveStore } from "../store/preventiveStore";
import type { PreventivePlan } from "../types/preventive";

type Props = {
  open: boolean;
  plan: PreventivePlan;
  onClose: () => void;
};

const MaintenanceExecutionDialog = ({
  open,
  plan,
  onClose,
}: Props) => {
  const executeMaintenance = usePreventiveStore(
    (state) => state.executeMaintenance
  );

  const [executionDate, setExecutionDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [currentHours, setCurrentHours] = useState(0);

  const [technician, setTechnician] = useState("");

  const [duration, setDuration] = useState(0);

  const [laborCost, setLaborCost] = useState(0);

  const [partsCost, setPartsCost] = useState(0);

  const [notes, setNotes] = useState("");

  const totalCost = useMemo(
    () => laborCost + partsCost,
    [laborCost, partsCost]
  );

  const handleSave = () => {
    executeMaintenance(plan.id, {
      executionDate,
      currentHours,
      technician,
      duration,
      laborCost,
      partsCost,
      notes,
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
        تنفيذ الصيانة
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="تاريخ التنفيذ"
              type="date"
              value={executionDate}
              onChange={(e) =>
                setExecutionDate(e.target.value)
              }
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="ساعات التشغيل الحالية"
              type="number"
              value={currentHours}
              onChange={(e) =>
                setCurrentHours(Number(e.target.value))
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="اسم الفني"
              value={technician}
              onChange={(e) =>
                setTechnician(e.target.value)
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="مدة التنفيذ (ساعة)"
              type="number"
              value={duration}
              onChange={(e) =>
                setDuration(Number(e.target.value))
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="تكلفة العمالة"
              type="number"
              value={laborCost}
              onChange={(e) =>
                setLaborCost(Number(e.target.value))
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="تكلفة قطع الغيار"
              type="number"
              value={partsCost}
              onChange={(e) =>
                setPartsCost(Number(e.target.value))
              }
            />
          </Grid>

          <Grid item xs={12}>
            <Paper
              sx={{
                p: 2,
                bgcolor: "success.light",
                color: "success.contrastText",
                borderRadius: 2,
              }}
            >
              <Typography variant="h6">
                إجمالي التكلفة
              </Typography>

              <Typography
                variant="h4"
                fontWeight={700}
              >
                {totalCost.toLocaleString()} ريال
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="h6"
              fontWeight={700}
            >
              قائمة الفحص
            </Typography>

            <Stack spacing={1} mt={2}>
              {plan.checklist.map((item) => (
                <Paper
                  key={item.id}
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        defaultChecked={
                          item.completed
                        }
                      />
                    }
                    label={item.title}
                  />
                </Paper>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="ملاحظات التنفيذ"
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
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
          color="success"
          onClick={handleSave}
        >
          تنفيذ الصيانة
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MaintenanceExecutionDialog;