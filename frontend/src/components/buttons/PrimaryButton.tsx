import {
  Button,
  type ButtonProps,
} from "@mui/material";

type PrimaryButtonProps = ButtonProps;

const PrimaryButton = ({
  children,
  sx,
  ...props
}: PrimaryButtonProps) => {
  return (
    <Button
      variant="contained"
      disableElevation
      sx={{
        borderRadius: 3,
        px: 3,
        py: 1,
        textTransform: "none",
        fontWeight: 700,
        fontSize: "0.95rem",
        minWidth: 120,
        boxShadow: "0 8px 20px rgba(15,76,129,0.20)",
        transition: "0.25s",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow:
            "0 12px 28px rgba(15,76,129,0.28)",
        },

        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;