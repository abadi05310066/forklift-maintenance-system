import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

type DeleteMaintenanceDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const DeleteMaintenanceDialog = ({
  open,
  onClose,
  onConfirm,
}: DeleteMaintenanceDialogProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle>
        حذف أمر الصيانة
      </DialogTitle>

      <DialogContent>
        <Typography>
          هل أنت متأكد من حذف أمر الصيانة؟
        </Typography>

        <Typography
          color="error"
          sx={{ mt: 2 }}
        >
          لا يمكن التراجع بعد الحذف.
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          إلغاء
        </Button>

        <Button
          variant="contained"
          color="error"
          onClick={onConfirm}
        >
          حذف
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteMaintenanceDialog;