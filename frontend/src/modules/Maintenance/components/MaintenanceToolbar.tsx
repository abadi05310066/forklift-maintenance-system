import {
  Button,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";

const MaintenanceToolbar = () => {
  return (
    <Stack
      direction="row"
      spacing={2}
      justifyContent="space-between"
      alignItems="center"
      flexWrap="wrap"
    >
      <Stack
        direction="row"
        spacing={2}
        flexWrap="wrap"
      >
        <TextField
          size="small"
          placeholder="بحث..."
          InputProps={{
            startAdornment: <SearchIcon fontSize="small" />,
          }}
          sx={{ minWidth: 260 }}
        />

        <TextField
          select
          size="small"
          label="الحالة"
          defaultValue="all"
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="all">الكل</MenuItem>
          <MenuItem value="open">مفتوح</MenuItem>
          <MenuItem value="progress">قيد التنفيذ</MenuItem>
          <MenuItem value="completed">مكتمل</MenuItem>
          <MenuItem value="cancelled">ملغي</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          label="الأولوية"
          defaultValue="all"
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="all">الكل</MenuItem>
          <MenuItem value="low">منخفضة</MenuItem>
          <MenuItem value="medium">متوسطة</MenuItem>
          <MenuItem value="high">عالية</MenuItem>
          <MenuItem value="critical">حرجة</MenuItem>
        </TextField>
      </Stack>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
      >
        إضافة أمر صيانة
      </Button>
    </Stack>
  );
};

export default MaintenanceToolbar;