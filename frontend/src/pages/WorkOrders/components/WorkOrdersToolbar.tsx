import {
  Box,
  Button,
  Stack,
  TextField,
} from "@mui/material";

type Props = {
  onAdd: () => void;
};

const WorkOrdersToolbar = ({
  onAdd,
}: Props) => {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      spacing={2}
      sx={{ mb: 3 }}
    >
      <TextField
        size="small"
        placeholder="بحث..."
        sx={{ width: 320 }}
      />

      <Box>
        <Button
          variant="contained"
          onClick={onAdd}
        >
          إنشاء أمر صيانة
        </Button>
      </Box>
    </Stack>
  );
};

export default WorkOrdersToolbar;