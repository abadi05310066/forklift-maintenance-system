import { useParams } from "react-router-dom";
import { useState } from "react";

import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import MaintenanceExecutionDialog from "./dialogs/MaintenanceExecutionDialog";
import { usePreventiveStore } from "./store/preventiveStore";
import { useForkliftStore } from "../Forklifts/store/forkliftStore";

const MaintenancePlanDetailsPage = () => {
  const { id } = useParams();

  const plan = usePreventiveStore((state) =>
    state.getPlanById(id ?? "")
  );

  const getForkliftById = useForkliftStore(
    (state) => state.getForkliftById
  );

  const [executionOpen, setExecutionOpen] =
    useState(false);

  if (!plan) {
    return (
      <Box sx={{ p: 5 }}>
        <Typography variant="h4">
          خطة الصيانة غير موجودة
        </Typography>
      </Box>
    );
  }

  const forklift = getForkliftById(Number(plan.forkliftId));

  return (
    <Box
      sx={{
        p: 3,
        maxWidth: 1400,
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
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
          mb={3}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
            >
              {plan.name}
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
            >
              {plan.description}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              color="success"
              onClick={() =>
                setExecutionOpen(true)
              }
            >
              تنفيذ الصيانة
            </Button>

            <Button
              variant="contained"
              color="warning"
            >
              تعديل
            </Button>

            <Button
              color="error"
              variant="contained"
            >
              حذف
            </Button>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              الكود
            </Typography>

            <Typography>
              {plan.code}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              التكرار
            </Typography>

            <Typography>
              {plan.frequency}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              الحالة
            </Typography>

            <Chip
              color={
                plan.status === "Active"
                  ? "success"
                  : "default"
              }
              label={
                plan.status === "Active"
                  ? "نشطة"
                  : "موقفة"
              }
            />
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              الرافعة
            </Typography>

            <Typography>
              {forklift
                ? `${forklift.code} - ${forklift.brand} ${forklift.model}`
                : "-"}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              الاستحقاق القادم
            </Typography>

            <Typography>
              {plan.nextDueDate}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              التكلفة التقديرية
            </Typography>

            <Typography>
              {plan.estimatedCost} ريال
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight={700}>
              مدة التنفيذ
            </Typography>

            <Typography>
              {plan.estimatedDuration} دقيقة
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
          </Grid>          <Grid item xs={12}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography
                variant="h6"
                fontWeight={700}
              >
                قائمة الفحص
              </Typography>

              <Chip
                color="primary"
                label={`${
                  plan.checklist.filter(
                    (item) => item.completed
                  ).length
                } / ${plan.checklist.length}`}
              />
            </Stack>

            <Stack spacing={2}>
              {plan.checklist.map((item) => (
                <Paper
                  key={item.id}
                  variant="outlined"
                  sx={{
                    p: 2,
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "center",
                    borderLeft: item.completed
                      ? "5px solid #2e7d32"
                      : "5px solid #ed6c02",
                    borderRadius: 2,
                  }}
                >
                  <Typography>
                    {item.title}
                  </Typography>

                  <Chip
                    color={
                      item.completed
                        ? "success"
                        : "default"
                    }
                    label={
                      item.completed
                        ? "مكتمل"
                        : "غير مكتمل"
                    }
                  />
                </Paper>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
          </Grid>       
             <Grid item xs={12}>
            <Typography
              variant="h6"
              fontWeight={700}
              mb={2}
            >
              سجل التنفيذ
            </Typography>

            {plan.executionHistory.length === 0 ? (
              <Paper
                variant="outlined"
                sx={{ p: 3 }}
              >
                <Typography fontWeight={600}>
                  لم يتم تنفيذ أي صيانة لهذه الخطة حتى الآن.
                </Typography>

                <Typography
                  color="text.secondary"
                  mt={1}
                >
                  عند تنفيذ أول عملية صيانة سيظهر السجل هنا تلقائيًا.
                </Typography>
              </Paper>
            ) : (
              <Stack spacing={2}>
                {plan.executionHistory.map((execution) => (
                  <Paper
                    key={execution.id}
                    variant="outlined"
                    sx={{
                      p: 3,
                      borderRadius: 2,
                    }}
                  >
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          رقم أمر العمل
                        </Typography>

                        <Typography fontWeight={700}>
                          {execution.workOrderNo}
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          تاريخ التنفيذ
                        </Typography>

                        <Typography>
                          {execution.executionDate}
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          الفني
                        </Typography>

                        <Typography>
                          {execution.technician}
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          ساعات التشغيل
                        </Typography>

                        <Typography>
                          {execution.currentHours}
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          مدة التنفيذ
                        </Typography>

                        <Typography>
                          {execution.duration} ساعة
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          تكلفة العمالة
                        </Typography>

                        <Typography>
                          {execution.laborCost.toLocaleString()} ريال
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          تكلفة قطع الغيار
                        </Typography>

                        <Typography>
                          {execution.partsCost.toLocaleString()} ريال
                        </Typography>
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          إجمالي التكلفة
                        </Typography>

                        <Chip
                          color="success"
                          label={`${execution.totalCost.toLocaleString()} ريال`}
                        />
                      </Grid>

                      {execution.notes && (
                        <Grid item xs={12}>
                          <Divider sx={{ my: 1 }} />

                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            الملاحظات
                          </Typography>

                          <Typography mt={1}>
                            {execution.notes}
                          </Typography>
                        </Grid>
                      )}
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
          </Grid>
        </Grid>
      </Paper>

      <MaintenanceExecutionDialog
        open={executionOpen}
        plan={plan}
        onClose={() => setExecutionOpen(false)}
      />
    </Box>
  );
};

export default MaintenancePlanDetailsPage;