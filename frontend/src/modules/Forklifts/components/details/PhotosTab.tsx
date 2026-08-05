import {
  AddPhotoAlternateRounded,
  PhotoRounded,
} from "@mui/icons-material";

import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

const photos = [
  {
    id: 1,
    title: "الصورة الرئيسية",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900",
  },
  {
    id: 2,
    title: "الجانب الأيسر",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900",
  },
  {
    id: 3,
    title: "المحرك",
    image:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=900",
  },
  {
    id: 4,
    title: "الشوك",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900",
  },
];

export default function PhotosTab() {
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
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              variant="h6"
              fontWeight={700}
            >
              معرض الصور
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
            >
              جميع الصور الخاصة بالرافعة.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={
              <AddPhotoAlternateRounded />
            }
          >
            إضافة صورة
          </Button>
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        {photos.map((photo) => (
          <Grid
            item
            xs={12}
            sm={6}
            lg={3}
            key={photo.id}
          >
            <Paper
              elevation={0}
              sx={{
                overflow: "hidden",
                borderRadius: 4,
                border:
                  "1px solid #E2E8F0",
                transition: ".25s",

                "&:hover": {
                  transform:
                    "translateY(-4px)",
                  boxShadow:
                    "0 12px 25px rgba(0,0,0,.10)",
                },
              }}
            >
              <Box
                component="img"
                src={photo.image}
                sx={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                }}
              />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                p={2}
              >
                <Typography
                  fontWeight={700}
                >
                  {photo.title}
                </Typography>

                <PhotoRounded
                  color="primary"
                />
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}