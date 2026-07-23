import { Box, Typography } from "@mui/material";

const MaintenanceAlertsPage = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h4"
        fontWeight={700}
      >
        🚨 تنبيهات الصيانة
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        سيتم عرض جميع تنبيهات
        الصيانة الوقائية هنا.
      </Typography>
    </Box>
  );
};

export default MaintenanceAlertsPage;