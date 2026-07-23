import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
} from "@mui/material";

interface UsersToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onAddUser: () => void;
}

const UsersToolbar = ({
  search,
  onSearchChange,
  onAddUser,
}: UsersToolbarProps) => {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={2}
      mb={3}
    >
      <Box sx={{ width: 350 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="البحث عن مستخدم..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onAddUser}
      >
        إضافة مستخدم
      </Button>
    </Stack>
  );
};

export default UsersToolbar;