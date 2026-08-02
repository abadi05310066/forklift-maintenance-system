import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BuildIcon from "@mui/icons-material/Build";
import EditIcon from "@mui/icons-material/Edit";
import { Button, Stack } from "@mui/material";

type Props = {
  onBack: () => void;
  onEdit: () => void;
  onMaintenance: () => void;
  onWorkOrder: () => void;
};

export default function ForkliftActionButtons({
  onBack,
  onEdit,
  onMaintenance,
  onWorkOrder,
}: Props) {
  return (
    <Stack spacing={2} alignItems="stretch">
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={onBack}
      >
        رجوع
      </Button>

      <Button
        startIcon={<EditIcon />}
        variant="contained"
        onClick={onEdit}
      >
        تعديل
      </Button>

      <Button
        startIcon={<BuildIcon />}
        variant="contained"
        color="warning"
        onClick={onMaintenance}
      >
        تسجيل صيانة
      </Button>

      <Button
        startIcon={<AssignmentIcon />}
        variant="contained"
        color="success"
        onClick={onWorkOrder}
      >
        إنشاء أمر عمل
      </Button>
    </Stack>
  );
}