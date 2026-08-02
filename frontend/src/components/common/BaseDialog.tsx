import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";

import type {
  DialogProps,
  SxProps,
  Theme,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import type { ReactNode } from "react";

interface BaseDialogProps {
  open: boolean;
  title: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  maxWidth?: DialogProps["maxWidth"];
  fullWidth?: boolean;
  fullScreen?: boolean;
  hideCloseButton?: boolean;
  dividers?: boolean;
  contentSx?: SxProps<Theme>;
}

export default function BaseDialog({
  open,
  title,
  children,
  actions,
  onClose,
  maxWidth = "md",
  fullWidth = true,
  fullScreen = false,
  hideCloseButton = false,
  dividers = true,
  contentSx,
}: BaseDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      fullScreen={fullScreen}
    >
      <DialogTitle sx={{ px: 3, py: 2.5 }}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography
            variant="h6"
            fontWeight={700}
          >
            {title}
          </Typography>

          {!hideCloseButton && (
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          )}
        </Box>
      </DialogTitle>

      <DialogContent
        dividers={dividers}
        sx={contentSx}
      >
        {children}
      </DialogContent>

      {actions && (
        <DialogActions sx={{ px: 3, py: 2 }}>
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
}