import { useMemo, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";

import PageHeader from "../../components/common/PageHeader";
import SectionCard from "../../components/common/SectionCard";

import PlanTable from "./components/PlanTable";
import PlanDialog from "./components/PlanDialog";

import { usePreventiveStore } from "./store/preventiveStore";

import type { PreventivePlan } from "./types/preventive";
import type { AppLanguage } from "../../theme/theme";

type PreventiveMaintenancePageProps = {
  language: AppLanguage;
};

export default function PreventiveMaintenancePage({
  language,
}: PreventiveMaintenancePageProps) {
  const plans = usePreventiveStore(
    (state) => state.plans,
  );

  const addPlan = usePreventiveStore(
    (state) => state.addPlan,
  );

  const updatePlan = usePreventiveStore(
    (state) => state.updatePlan,
  );

  const deletePlan = usePreventiveStore(
    (state) => state.deletePlan,
  );

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedPlan, setSelectedPlan] =
    useState<PreventivePlan | null>(null);

  const sortedPlans = useMemo(
    () =>
      [...plans].sort((a, b) =>
        a.code.localeCompare(b.code),
      ),
    [plans],
  );

  const handleAdd = () => {
    setSelectedPlan(null);
    setDialogOpen(true);
  };

  const handleEdit = (
    plan: PreventivePlan,
  ) => {
    setSelectedPlan(plan);
    setDialogOpen(true);
  };

  const handleDelete = (
    plan: PreventivePlan,
  ) => {
    setSelectedPlan(plan);
    setDeleteOpen(true);
  };

  const handleSave = (
    plan: PreventivePlan,
  ) => {
    const exists = plans.some(
      (item) => item.id === plan.id,
    );

    if (exists) {
      updatePlan(plan);
    } else {
      addPlan(plan);
    }

    setDialogOpen(false);
    setSelectedPlan(null);
  };

  const confirmDelete = () => {
    if (selectedPlan) {
      deletePlan(selectedPlan.id);
    }

    setDeleteOpen(false);
    setSelectedPlan(null);
  };  return (
    <>
      <PageHeader
        title={
          language === "en"
            ? "Preventive Maintenance"
            : "الصيانة الوقائية"
        }
        subtitle={
          language === "en"
            ? "Create and manage preventive maintenance plans for forklifts."
            : "إدارة وإنشاء خطط الصيانة الوقائية للرافعات الشوكية."
        }
        actions={
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={handleAdd}
          >
            {language === "en"
              ? "New Plan"
              : "إضافة خطة"}
          </Button>
        }
      />

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <SectionCard
            title={
              language === "en"
                ? "Maintenance Plans"
                : "خطط الصيانة"
            }
            subtitle={
              language === "en"
                ? `${sortedPlans.length} Plans`
                : `${sortedPlans.length} خطة`
            }
          >
            <PlanTable
              language={language}
              plans={sortedPlans}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </SectionCard>
        </Grid>
      </Grid>

      <PlanDialog
        open={dialogOpen}
        language={language}
        plan={selectedPlan}
        onClose={() => {
          setDialogOpen(false);
          setSelectedPlan(null);
        }}
        onSave={handleSave}
      />

      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      >
        <DialogTitle>
          {language === "en"
            ? "Delete Plan"
            : "حذف الخطة"}
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            {language === "en"
              ? "Are you sure you want to delete this maintenance plan?"
              : "هل أنت متأكد من حذف خطة الصيانة؟"}
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => {
              setDeleteOpen(false);
              setSelectedPlan(null);
            }}
          >
            {language === "en"
              ? "Cancel"
              : "إلغاء"}
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={confirmDelete}
          >
            {language === "en"
              ? "Delete"
              : "حذف"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}