import {
  Button,
  FormControl,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;

  priority: string;
  onPriorityChange: (value: string) => void;

  onAdd: () => void;

  canCreate: boolean;
};

const WorkOrdersToolbar = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  onAdd,
  canCreate,
}: Props) => {
  return (
    <Stack
      direction={{
        xs: "column",
        lg: "row",
      }}
      spacing={2}
      justifyContent="space-between"
      sx={{ mb: 3 }}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        spacing={2}
        flex={1}
      >
        <TextField
          fullWidth
          size="small"
          value={search}
          placeholder="بحث برقم الأمر أو العنوان..."
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon />
              </InputAdornment>
            ),
          }}
        />

        <FormControl
          size="small"
          sx={{ minWidth: 180 }}
        >
          <TextField
            select
            value={status}
            onChange={(e) =>
              onStatusChange(e.target.value)
            }
          >
            <MenuItem value="">
              جميع الحالات
            </MenuItem>

            <MenuItem value="OPEN">
              مفتوح
            </MenuItem>

            <MenuItem value="IN_PROGRESS">
              قيد التنفيذ
            </MenuItem>

            <MenuItem value="COMPLETED">
              مكتمل
            </MenuItem>

            <MenuItem value="CANCELLED">
              ملغي
            </MenuItem>
          </TextField>
        </FormControl>

        <FormControl
          size="small"
          sx={{ minWidth: 180 }}
        >
          <TextField
            select
            value={priority}
            onChange={(e) =>
              onPriorityChange(e.target.value)
            }
          >
            <MenuItem value="">
              جميع الأولويات
            </MenuItem>

            <MenuItem value="LOW">
              منخفضة
            </MenuItem>

            <MenuItem value="MEDIUM">
              متوسطة
            </MenuItem>

            <MenuItem value="HIGH">
              عالية
            </MenuItem>

            <MenuItem value="URGENT">
              عاجلة
            </MenuItem>
          </TextField>
        </FormControl>
      </Stack>

      {canCreate && (
  <Button
    variant="contained"
    startIcon={<AddRoundedIcon />}
    onClick={onAdd}
    sx={{
      minWidth: 210,
      height: 40,
    }}
  >
    إنشاء أمر صيانة
  </Button>
)}
    </Stack>
  );
};

export default WorkOrdersToolbar;