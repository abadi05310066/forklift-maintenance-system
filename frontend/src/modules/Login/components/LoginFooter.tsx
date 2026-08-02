import { Divider, Stack, Typography } from "@mui/material";

export default function LoginFooter() {
  return (
    <Stack spacing={2} mt={5}>
      <Divider
        sx={{
          borderColor: "rgba(255,255,255,.12)",
        }}
      />

      <Typography
        variant="body2"
        align="center"
        color="rgba(255,255,255,.70)"
      >
        Version 1.0.0
      </Typography>

      
    </Stack>
  );
}