import { useMemo, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  Box,
 Button,
  Chip,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import DeleteForkliftDialog from "./components/DeleteForkliftDialog";
import { useForkliftStore } from "./store/forkliftStore";

import MaintenanceTab from "./components/MaintenanceTab";
import ForkliftKpiCards from "./components/ForkliftKpiCards";
import EditForkliftDialog from "./components/EditForkliftDialog";
import mockMaintenance from "./data/mockMaintenance";
import ForkliftInformationTab from "./components/ForkliftInformationTab";
import {
  calculateMonthlyCost,
  calculateOperatingHourCost,
  calculateTotalMaintenanceCost,
  calculateYearlyCost,
} from "./services/costCalculator";

const ForkliftDetailsPage = () => {
  const { id } = useParams();
const navigate = useNavigate();
  const forklift = useForkliftStore((state) =>
    state.getForkliftById(Number(id))
  );

  const [tab, setTab] = useState(0);
const [openEdit, setOpenEdit] = useState(false);
const [openDelete, setOpenDelete] =
  useState(false);

const deleteForklift = useForkliftStore(
  (state) => state.deleteForklift
);
const updateForklift = useForkliftStore(
  (state) => state.updateForklift
);
  if (!forklift) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h5">
          الرافعة غير موجودة
        </Typography>
      </Box>
    );
  }

  const currentYear = 2026;
  const currentMonth = 7;

  const totalCost = useMemo(
    () => calculateTotalMaintenanceCost(mockMaintenance),
    []
  );

  const monthlyCost = useMemo(
    () =>
      calculateMonthlyCost(
        mockMaintenance,
        currentMonth,
        currentYear
      ),
    []
  );

  const yearlyCost = useMemo(
    () =>
      calculateYearlyCost(
        mockMaintenance,
        currentYear
      ),
    []
  );

  const hourCost = useMemo(
    () =>
      calculateOperatingHourCost(
        totalCost,
        forklift.operatingHours
      ),
    [totalCost, forklift.operatingHours]
  );

  return (
    <Box
      sx={{
        p: 4,
        maxWidth: 1600,
        mx: "auto",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 4,
        }}
      >
        <Box
  display="flex"
  justifyContent="space-between"
  alignItems="center"
  mb={2}
>
  <Typography
    variant="h4"
    fontWeight={700}
  >
    🚜 {forklift.code}
  </Typography>

  <Box display="flex" gap={2}>
    <Button
      variant="contained"
      onClick={() => setOpenEdit(true)}
    >
      تعديل
    </Button>

    <Button
      color="error"
      variant="outlined"
      onClick={() => setOpenDelete(true)}
    >
      حذف
    </Button>
  </Box>
</Box>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          {forklift.brand} {forklift.model}
        </Typography>

        <Chip
          label={
            forklift.status === "Working"
              ? "تعمل"
              : forklift.status === "Maintenance"
              ? "تحت الصيانة"
              : "متوقفة"
          }
          color={
            forklift.status === "Working"
              ? "success"
              : forklift.status === "Maintenance"
              ? "warning"
              : "error"
          }
          sx={{ mb: 4 }}
        />

        <ForkliftKpiCards
          totalCost={totalCost}
          monthlyCost={monthlyCost}
          yearlyCost={yearlyCost}
          hourCost={hourCost}
        />

        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          sx={{ mb: 4 }}
        >
          <Tab label="المعلومات" />
          <Tab label="الصيانة" />
          <Tab label="التكاليف" />
          <Tab label="قطع الغيار" />
          <Tab label="الصور" />
          <Tab label="المرفقات" />
        </Tabs>

        {tab === 0 && (
  <ForkliftInformationTab
    forklift={forklift}
  />
)}

        {tab === 1 && <MaintenanceTab />}

        {tab === 2 && (
          <Typography variant="h6">
            التكاليف
          </Typography>
        )}

        {tab === 3 && (
          <Typography variant="h6">
            قطع الغيار
          </Typography>
        )}

        {tab === 4 && (
          <Typography variant="h6">
            الصور
          </Typography>
        )}

        {tab === 5 && (
          <Typography variant="h6">
            المرفقات
          </Typography>
        )}<EditForkliftDialog
  open={openEdit}
  forklift={forklift}
  onClose={() => setOpenEdit(false)}
  onSave={(data) => {
    updateForklift(data);
    setOpenEdit(false);
  }}
/><DeleteForkliftDialog
  open={openDelete}
  forkliftCode={forklift.code}
  onClose={() => setOpenDelete(false)}
  onDelete={() => {
    deleteForklift(forklift.id);
    navigate("/forklifts");
  }}
/>
      </Paper>
    </Box>
  );
};

export default ForkliftDetailsPage;