import {
  Box,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

const events = [
  {
    id: 1,
    date: "05 / 08 / 2026",
    title: "إنشاء أمر عمل",
    description: "تم إنشاء أمر عمل لفحص النظام الهيدروليكي.",
    color: "#2563EB",
    type: "أمر عمل",
  },
  {
    id: 2,
    date: "04 / 08 / 2026",
    title: "صيانة دورية",
    description: "تم تغيير الزيت والفلتر وإجراء الفحص الدوري.",
    color: "#16A34A",
    type: "صيانة",
  },
  {
    id: 3,
    date: "30 / 07 / 2026",
    title: "عطل",
    description: "توقفت الرافعة بسبب انخفاض ضغط الزيت.",
    color: "#DC2626",
    type: "عطل",
  },
  {
    id: 4,
    date: "20 / 07 / 2026",
    title: "استبدال قطعة غيار",
    description: "تم تركيب مضخة هيدروليك جديدة.",
    color: "#F59E0B",
    type: "قطع غيار",
  },
];

export default function TimelineTab() {
  return (
    <Stack spacing={3}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          border: "1px solid #E2E8F0",
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
        >
          السجل الزمني
        </Typography>

        <Typography
          color="text.secondary"
          mt={1}
        >
          جميع الأحداث المرتبطة بهذه الرافعة مرتبة زمنياً.
        </Typography>
      </Paper>

      <Stack spacing={3}>
        {events.map((event) => (
          <Box
            key={event.id}
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "stretch",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: 40,
              }}
            >
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  bgcolor: event.color,
                  mt: 1,
                }}
              />

              <Box
                sx={{
                  flex: 1,
                  width: 2,
                  bgcolor: "#E2E8F0",
                  mt: 1,
                }}
              />
            </Box>

            <Paper
              elevation={0}
              sx={{
                flex: 1,
                p: 3,
                borderRadius: 4,
                border: "1px solid #E2E8F0",
                transition: ".25s",

                "&:hover": {
                  borderColor: event.color,
                  transform: "translateY(-2px)",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,.08)",
                },
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography
                  fontWeight={700}
                  fontSize={18}
                >
                  {event.title}
                </Typography>

                <Chip
                  label={event.type}
                  size="small"
                  sx={{
                    bgcolor: event.color,
                    color: "#fff",
                    fontWeight: 700,
                  }}
                />
              </Stack>

              <Typography
                color="text.secondary"
                mb={2}
              >
                {event.description}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {event.date}
              </Typography>
            </Paper>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}