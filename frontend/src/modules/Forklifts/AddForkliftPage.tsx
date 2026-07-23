import { forkliftService } from "./services/forklift.service";
import { useState } from "react";
import {
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";


import type { Forklift } from "./types/forklift";

const steps = [
  "المعلومات الأساسية",
  "البيانات الفنية",
  "الموقع",
  "الشراء",
  "المرفقات",
];

const AddForkliftPage = () => {
  const navigate = useNavigate();

  

  const [activeStep, setActiveStep] =
    useState(0);
const [form, setForm] = useState<Forklift>({
  id: Date.now(),

  code: "",
  name: "",
  brand: "",
  model: "",
  serialNumber: "",
  manufactureYear: new Date().getFullYear(),

  fuelType: "Diesel",

  operatingHours: 0,
  hourMeter: 0,

  departmentId: 1,
  
  location: "",

  status: "Working",

  healthScore: 100,

  purchaseCost: 0,

  purchaseDate: "",

  image: "",

  qrCode: "",

  notes: "",
});
  const next = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const back = () => {
    if (activeStep > 0) {
      setActiveStep((prev) => prev - 1);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight={700} mb={4}>
        🚜 إضافة رافعة جديدة
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((step) => (
            <Step key={step}>
              <StepLabel>{step}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box mt={6}>
          {activeStep === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="رقم الرافعة"
                  placeholder="FL-001"
                  value={form.code}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      code: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="اسم الرافعة"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="الشركة المصنعة"
                  value={form.brand}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      brand: e.target.value,
                    })
                  }
                >
                  <MenuItem value="Toyota">Toyota</MenuItem>
                  <MenuItem value="Hyster">Hyster</MenuItem>
                  <MenuItem value="CAT">CAT</MenuItem>
                  <MenuItem value="Linde">Linde</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="الموديل"
                  value={form.model}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      model: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="الرقم التسلسلي"
                  value={form.serialNumber}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      serialNumber: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="سنة الصنع"
                  value={form.manufactureYear}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      manufactureYear: parseInt(e.target.value) || 0,
                    })
                  }
                />
              </Grid>
            </Grid>
          )}

          {activeStep > 0 && (
            <Box
              sx={{
                height: 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px dashed #ddd",
                borderRadius: 3,
              }}
            >
              <Typography variant="h6">
                {steps[activeStep]}
              </Typography>
            </Box>
          )}
        </Box>

        <Box
          mt={5}
          display="flex"
          justifyContent="space-between"
        >
          <Button
            variant="outlined"
            disabled={activeStep === 0}
            onClick={back}
          >
            السابق
          </Button>

         <Button
  variant="contained"
  onClick={async () => {
    if (activeStep < steps.length - 1) {
      next();
      return;
    }

    try {
      await forkliftService.create({
        code: form.code,
        name: form.name,
        brand: form.brand,
        model: form.model,
        serialNumber: form.serialNumber,
        manufactureYear: form.manufactureYear,
        purchaseDate: form.purchaseDate,
        purchaseCost: form.purchaseCost,
        operatingHours: form.operatingHours,
        healthScore: form.healthScore,
        status: form.status,
        location: form.location,
        departmentId: form.departmentId,
      });

      navigate("/forklifts");
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء حفظ الرافعة");
    }
  }}

>
  {activeStep === steps.length - 1
    ? "حفظ"
    : "التالي"}
</Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddForkliftPage;