import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  InputAdornment,
  TextField,
  type TextFieldProps,
} from "@mui/material";

type BaseSearchProps = Omit<TextFieldProps, "variant">;

export default function BaseSearch(props: BaseSearchProps) {
  return (
    <TextField
      {...props}
      variant="outlined"
      size="small"
      placeholder={props.placeholder ?? "بحث..."}
      sx={{
        minWidth: { xs: "100%", sm: 280 },
        ...props.sx,
      }}
      InputProps={{
        ...props.InputProps,
        startAdornment: (
          <InputAdornment position="start">
            <SearchRoundedIcon fontSize="small" />
          </InputAdornment>
        ),
      }}
    />
  );
}