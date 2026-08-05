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

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";

import type { Forklift } from "../../Forklifts/types/forklift";
import type { WorkOrder } from "../../WorkOrders/types/workOrder";
import type { AppLanguage } from "../../../theme/theme";

type Props = {
  language: AppLanguage;
  forklifts: Forklift[];
  workOrders: WorkOrder[];
};

export default function DashboardBody({
  language,
  
  workOrders,
}: Props) {

  const alerts = [
    {
      color: "#EF4444",
      icon: <ErrorOutlineRoundedIcon />,
      title:
        language === "en"
          ? "Critical Fault"
          : "عطل حرج",

      description:
        language === "en"
          ? "Forklift needs immediate maintenance."
          : "رافعة تحتاج صيانة فورية.",
    },

    {
      color: "#F59E0B",
      icon: <EngineeringRoundedIcon />,
      title:
        language === "en"
          ? "Scheduled Maintenance"
          : "صيانة مجدولة",

      description:
        language === "en"
          ? "Maintenance due this week."
          : "يوجد صيانة مستحقة هذا الأسبوع.",
    },

    {
      color: "#3B82F6",
      icon: <InfoRoundedIcon />,
      title:
        language === "en"
          ? "Information"
          : "معلومة",

      description:
        language === "en"
          ? "All maintenance reports updated."
          : "تم تحديث جميع تقارير الصيانة.",
    },

    {
      color: "#8B5CF6",
      icon: <WarningAmberRoundedIcon />,
      title:
        language === "en"
          ? "Cost Alert"
          : "تنبيه تكلفة",

      description:
        language === "en"
          ? "Maintenance cost exceeded monthly budget."
          : "تكلفة الصيانة تجاوزت الميزانية الشهرية.",
    },
  ];

 return (

  <Box
    sx={{
      minHeight: "100%",
     px: 1.5,
py: 1,

      background:
        "linear-gradient(180deg,#F8FAFC 0%,#EEF3F9 100%)",

      backgroundImage: `
        radial-gradient(circle at top left,#E9EEFF 0%,transparent 40%),
        radial-gradient(circle at bottom right,#F2EFFF 0%,transparent 35%)
      `,

      borderRadius: 6,
    }}
  >

    <Grid
      container
      spacing={3}
    >

      {/* Work Orders */}

      <Grid
        item
        xs={12}
        lg={6}
      >

        <Paper
          elevation={0}
          sx={{
            p: 2.25,
            borderRadius: 6,
            bgcolor: "#FCFCFD",
            height: 430,
display: "flex",
flexDirection: "column",
            border: "1px solid #E5E7EB",
            boxShadow:
              "0 10px 30px rgba(15,23,42,.05)",
          }}
        >

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >

            <Box>

              <Typography
                variant="h5"
                fontWeight={800}
              >
                {language === "en"
                  ? "Work Orders"
                  : "أوامر العمل"}
              </Typography>

              <Typography
                color="text.secondary"
              >
                {language === "en"
                  ? "Latest maintenance orders"
                  : "آخر أوامر الصيانة"}
              </Typography>

            </Box>

            <Button
              variant="contained"
              startIcon={<BuildRoundedIcon />}
              sx={{
                borderRadius: 3,
                px: 3,
              }}
            >
              {language === "en"
                ? "View All"
                : "عرض الكل"}
            </Button>

          </Stack>

          <Grid
            container
            sx={{
              bgcolor: "#F5F7FB",
              borderRadius: 3,
              py: 1.5,
              px: 2,
              mb: 2,
            }}
          >

         <Grid item xs={1}>
  <Typography fontWeight={700}>#</Typography>
</Grid>

<Grid item xs={3}>
  <Typography fontWeight={700}>
    {language === "en" ? "Order No." : "رقم الأمر"}
  </Typography>
</Grid>

<Grid item xs={4}>
  <Typography fontWeight={700}>
    {language === "en" ? "Title" : "العنوان"}
  </Typography>
</Grid>

<Grid item xs={2}>
  <Typography fontWeight={700}>
    {language === "en" ? "Status" : "الحالة"}
  </Typography>
</Grid>

<Grid item xs={2}>
  <Typography fontWeight={700}>
    {language === "en" ? "Opened" : "تاريخ الفتح"}
  </Typography>
</Grid>

</Grid>

<Stack
  spacing={1.2}
  sx={{
    flex: 1,
    overflowY: "auto",
    pr: 1,
  }}
>

  {workOrders.slice(0, 5).map((order) => (

    <Paper
      key={order.id}
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        border: "1px solid #EEF2F7",
        transition: ".2s",

        "&:hover": {
          bgcolor: "#F8FAFC",
          transform: "translateY(-2px)",
        },
      }}
    >

      <Grid
        container
        alignItems="center"
      >

        <Grid item xs={1}>
          <Typography fontWeight={700}>
            {order.id}
          </Typography>
        </Grid>

        <Grid item xs={3}>
          <Typography fontWeight={700}>
            {order.workOrderNo}
          </Typography>
        </Grid>

        <Grid item xs={4}>
          <Typography noWrap>
            {order.title}
          </Typography>
        </Grid>

        <Grid item xs={2}>

          <Chip
            size="small"
            label={order.status}
            color={
              order.status === "COMPLETED"
                ? "success"
                : order.status === "IN_PROGRESS"
                ? "warning"
                : order.status === "CANCELLED"
                ? "error"
                : "primary"
            }
          />

        </Grid>

        <Grid item xs={2}>

          <Typography
            color="text.secondary"
            fontSize={13}
          >
            {new Date(order.openedAt).toLocaleDateString()}
          </Typography>

        </Grid>

      </Grid>

    </Paper>

  ))}

</Stack>

<Divider sx={{ my: 3 }} />

<Button
  fullWidth
  variant="outlined"
  sx={{
    borderRadius: 3,
    height: 46,
  }}
>
  {language === "en"
    ? "View All Work Orders"
    : "عرض جميع أوامر العمل"}
</Button>

</Paper>

</Grid>
      {/* Alerts */}

      <Grid
        item
        xs={12}
        lg={6}
      >
        <Paper
          elevation={0}
          sx={{
            p: 2.25,
            height: 430,
display: "flex",
flexDirection: "column",
            borderRadius: 6,
            bgcolor: "#FCFCFD",
            border: "1px solid #E5E7EB",
            boxShadow: "0 10px 30px rgba(15,23,42,.05)",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Box>

              <Typography
                variant="h5"
                fontWeight={800}
              >
                {language === "en"
                  ? "Alerts"
                  : "التنبيهات"}
              </Typography>

              <Typography color="text.secondary">
                {language === "en"
                  ? "Latest notifications"
                  : "آخر التنبيهات"}
              </Typography>

            </Box>

            <Button
              variant="outlined"
              color="error"
              sx={{
                borderRadius: 3,
              }}
            >
              {language === "en"
                ? "View All"
                : "عرض الكل"}
            </Button>

          </Stack>

          <Stack
  spacing={1.5}
  sx={{
    flex: 1,
    overflowY: "auto",
    pr: 1,
  }}
>

            {alerts.map((alert, index) => (

              <Paper
                key={index}
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "#F8FAFC",
                  borderLeft: `5px solid ${alert.color}`,

                  transition: ".2s",

                  "&:hover": {
                    bgcolor: "#F1F5F9",
                  },
                }}
              >

                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >

                  <Box
                    sx={{
                      color: alert.color,
                    }}
                  >
                    {alert.icon}
                  </Box>

                  <Box flex={1}>

                    <Typography
                      fontWeight={700}
                    >
                      {alert.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {alert.description}
                    </Typography>

                  </Box>

                </Stack>

              </Paper>

            ))}

          </Stack>

          <Divider sx={{ my: 3 }} />

          <Button
            fullWidth
            variant="outlined"
            color="error"
            sx={{
              borderRadius: 3,
              height: 46,
            }}
          >
            {language === "en"
              ? "View All Alerts"
              : "عرض جميع التنبيهات"}
          </Button>

        </Paper>

      </Grid>
            </Grid>

     


</Box>

);

}