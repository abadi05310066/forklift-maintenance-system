import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/authStore";
import { Permissions } from "../../../types/permissions";
type Props = {
  search: string;
  setSearch: (value: string) => void;
};

const ForkliftsToolbar = ({
  search,
  setSearch,
}: Props) => {
  const navigate = useNavigate();
const hasPermission = useAuthStore(
  (state) => state.hasPermission
);

const canAddForklift = hasPermission(
  Permissions.ADD_FORKLIFT
);
  return (
    <Stack
      direction={{ xs: "column", lg: "row" }}
      spacing={2}
      justifyContent="space-between"
      alignItems={{ xs: "stretch", lg: "center" }}
      sx={{ mb: 3 }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
      >
        <TextField
          size="small"
          placeholder="بحث برقم الرافعة أو الاسم..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          sx={{ minWidth: 300 }}
        />

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel>الحالة</InputLabel>

          <Select
            label="الحالة"
            defaultValue=""
          >
            <MenuItem value="">
              جميع الحالات
            </MenuItem>

            <MenuItem value="Working">
              تعمل
            </MenuItem>

            <MenuItem value="Maintenance">
              تحت الصيانة
            </MenuItem>

            <MenuItem value="Stopped">
              متوقفة
            </MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel>القسم</InputLabel>

          <Select
            label="القسم"
            defaultValue=""
          >
            <MenuItem value="">
              جميع الأقسام
            </MenuItem>

            <MenuItem value="المستودع">
              المستودع
            </MenuItem>

            <MenuItem value="الإنتاج">
              الإنتاج
            </MenuItem>

            <MenuItem value="الشحن">
              الشحن
            </MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <Stack direction="row" spacing={2}>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
        >
          إعادة تعيين
        </Button>

        {canAddForklift && (
  <Box>
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={() =>
        navigate("/forklifts/add")
      }
    >
      إضافة رافعة
    </Button>
  </Box>
)}
      </Stack>
    </Stack>
  );
};

export default ForkliftsToolbar;