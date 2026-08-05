import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

type Props = {
  open: boolean;
  forkliftCode: string;
  onClose: () => void;
  onDelete: () => void;
};

const DeleteForkliftDialog = ({
  open,
  forkliftCode,
  onClose,
  onDelete,
}: Props) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>
        حذف الرافعة
      </DialogTitle>

      <DialogContent>
        <Typography>
          هل أنت متأكد من حذف الرافعة
          <strong> {forkliftCode} </strong>
          ؟
        </Typography>

        <Typography
          mt={2}
          color="error"
          variant="body2"
        >
          لا يمكن التراجع عن هذه العملية.
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          إلغاء
        </Button>

        <Button
          color="error"
          variant="contained"
          onClick={onDelete}
        >
          حذف
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteForkliftDialog;