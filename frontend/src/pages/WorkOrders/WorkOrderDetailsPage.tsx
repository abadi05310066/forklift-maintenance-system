import { Box, Typography } from "@mui/material";

const WorkOrderDetailsPage = () => {
  console.log("PAGE RENDERED");

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h3">
        تفاصيل أمر الصيانة
      </Typography>

      <Typography>
        الصفحة تعمل بنجاح ✅
      </Typography>
    </Box>
  );
};

export default WorkOrderDetailsPage;