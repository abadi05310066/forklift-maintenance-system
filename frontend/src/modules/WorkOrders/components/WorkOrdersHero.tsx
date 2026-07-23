import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import { Box, Stack, Typography } from "@mui/material";

const WorkOrdersHero = () => {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        p: 4,
        mb: 3,
        background:
          "linear-gradient(135deg,#0F4C81 0%,#1976d2 100%)",
        color: "#fff",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #fff 2px, transparent 2px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        sx={{ position: "relative" }}
      >
        <AssignmentRoundedIcon
          sx={{
            fontSize: 54,
          }}
        />

        <Box>
          <Typography
            variant="h4"
            fontWeight={700}
          >
            أوامر الصيانة
          </Typography>

          <Typography
            sx={{
              opacity: .9,
              mt: .5,
            }}
          >
            إدارة ومتابعة جميع أوامر الصيانة الخاصة
            بالرافعات الشوكية.
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

export default WorkOrdersHero;