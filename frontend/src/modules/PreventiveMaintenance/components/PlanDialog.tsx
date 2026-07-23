import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

import type { AppLanguage } from "../../../theme/theme";

import type {
  ChecklistItem,
  MaintenanceFrequency,
  PreventivePlan,
} from "../types/preventive";

type PlanDialogProps = {
  open: boolean;
  language: AppLanguage;
  plan?: PreventivePlan | null;

  onClose: () => void;
  onSave: (plan: PreventivePlan) => void;
};

const frequencyOptions: MaintenanceFrequency[] = [
  "Daily",
  "Weekly",
  "Monthly",
  "Quarterly",
  "SemiAnnual",
  "Annual",
  "Hours",
];

const createEmptyPlan = (): PreventivePlan => ({
  id: crypto.randomUUID(),

  code: "",

  name: "",

  forkliftId: "",

  description: "",

  frequency: "Monthly",

  interval: 1,

  nextDueDate: "",

  nextDueHours: null,

  estimatedCost: 0,

  estimatedDuration: 0,

  status: "Active",

  checklist: [],

  executionHistory: [],

  createdAt: new Date().toISOString(),

  updatedAt: new Date().toISOString(),
});

export default function PlanDialog({
  open,
  language,
  plan,
  onClose,
  onSave,
}: PlanDialogProps) {
  const [form, setForm] =
    useState<PreventivePlan>(createEmptyPlan());

  const [newChecklist, setNewChecklist] =
    useState("");

  useEffect(() => {
    if (plan) {
      setForm(plan);
    } else {
      setForm(createEmptyPlan());
    }
  }, [plan, open]);

  const updateField = <
    K extends keyof PreventivePlan
  >(
    key: K,
    value: PreventivePlan[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const addChecklist = () => {
    if (!newChecklist.trim()) return;

    const item: ChecklistItem = {
      id: crypto.randomUUID(),
      title: newChecklist,
      completed: false,
    };

    setForm((prev) => ({
      ...prev,
      checklist: [...prev.checklist, item],
    }));

    setNewChecklist("");
  };

  const removeChecklist = (id: string) => {
    setForm((prev) => ({
      ...prev,
      checklist: prev.checklist.filter(
        (item) => item.id !== id,
      ),
    }));
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        {plan
          ? language === "en"
            ? "Edit Preventive Plan"
            : "تعديل خطة الصيانة"
          : language === "en"
          ? "New Preventive Plan"
          : "إضافة خطة صيانة"}
      </DialogTitle>

      <DialogContent>
        <Stack
          spacing={3}
          sx={{ mt: 1 }}
        >          <TextField
            label={language === "en" ? "Code" : "الكود"}
            value={form.code}
            onChange={(e) =>
              updateField("code", e.target.value)
            }
            fullWidth
          />

          <TextField
            label={language === "en" ? "Plan Name" : "اسم الخطة"}
            value={form.name}
            onChange={(e) =>
              updateField("name", e.target.value)
            }
            fullWidth
          />

          <TextField
            label={language === "en" ? "Forklift" : "الرافعة"}
            value={form.forkliftId}
            onChange={(e) =>
              updateField("forkliftId", e.target.value)
            }
            fullWidth
          />

          <TextField
            select
            label={language === "en" ? "Frequency" : "التكرار"}
            value={form.frequency}
            onChange={(e) =>
              updateField(
                "frequency",
                e.target.value as MaintenanceFrequency,
              )
            }
            fullWidth
          >
            {frequencyOptions.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>

          <Stack direction="row" spacing={2}>
            <TextField
              label={language === "en" ? "Interval" : "الفترة"}
              type="number"
              value={form.interval}
              onChange={(e) =>
                updateField(
                  "interval",
                  Number(e.target.value),
                )
              }
              fullWidth
            />

            <TextField
              label={
                language === "en"
                  ? "Estimated Cost"
                  : "التكلفة التقديرية"
              }
              type="number"
              value={form.estimatedCost}
              onChange={(e) =>
                updateField(
                  "estimatedCost",
                  Number(e.target.value),
                )
              }
              fullWidth
            />
          </Stack>

          <Stack direction="row" spacing={2}>
            <TextField
              label={
                language === "en"
                  ? "Estimated Duration (min)"
                  : "مدة التنفيذ (دقيقة)"
              }
              type="number"
              value={form.estimatedDuration}
              onChange={(e) =>
                updateField(
                  "estimatedDuration",
                  Number(e.target.value),
                )
              }
              fullWidth
            />

            <TextField
              label={
                language === "en"
                  ? "Next Due Date"
                  : "تاريخ الاستحقاق"
              }
              type="date"
              value={form.nextDueDate}
              onChange={(e) =>
                updateField(
                  "nextDueDate",
                  e.target.value,
                )
              }
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
            />
          </Stack>

          <TextField
            label={language === "en" ? "Description" : "الوصف"}
            multiline
            rows={3}
            value={form.description}
            onChange={(e) =>
              updateField("description", e.target.value)
            }
            fullWidth
          />

          <Divider />

          <Stack direction="row" spacing={2}>
            <TextField
              label={
                language === "en"
                  ? "Checklist Item"
                  : "عنصر الفحص"
              }
              value={newChecklist}
              onChange={(e) =>
                setNewChecklist(e.target.value)
              }
              fullWidth
            />

            <Button
              variant="contained"
              onClick={addChecklist}
            >
              {language === "en" ? "Add" : "إضافة"}
            </Button>
          </Stack>

          <Stack spacing={1}>
            {form.checklist.map((item) => (
              <Box
                key={item.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <span>{item.title}</span>

                <Button
                  color="error"
                  onClick={() =>
                    removeChecklist(item.id)
                  }
                >
                  {language === "en" ? "Delete" : "حذف"}
                </Button>
              </Box>
            ))}
          </Stack>        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          {language === "en"
            ? "Cancel"
            : "إلغاء"}
        </Button>

        <Button
          variant="contained"
          onClick={() =>
            onSave({
              ...form,
              updatedAt: new Date().toISOString(),
            })
          }
        >
          {language === "en"
            ? "Save"
            : "حفظ"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}