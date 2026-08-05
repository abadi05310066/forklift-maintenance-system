import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  TextField,
} from "@mui/material";
import { useState } from "react";

import type { Forklift } from "../../types/forklift";

type Props = {
  open: boolean;
  forklift: Forklift;
  onClose: () => void;
  onSave: (forklift: Forklift) => Promise<void>;
};

const EditForkliftDialog = ({
  open,
  forklift,
  onClose,
  onSave,
}: Props) => {
  const [form, setForm] =
    useState<Forklift>(forklift);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        تعديل الرافعة
      </DialogTitle>

      <DialogContent>
        <Grid
          container
          spacing={2}
          sx={{ mt: 1 }}
        >
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="رقم الرافعة"
              value={form.code}
              onChange={(e) =>
                setForm({
                  ...form,
                  code: e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="اسم الرافعة"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              select
              label="الشركة"
              value={form.brand}
              onChange={(e) =>
                setForm({
                  ...form,
                  brand: e.target.value,
                })
              }
            >
              <MenuItem value="Toyota">
                Toyota
              </MenuItem>

              <MenuItem value="CAT">
                CAT
              </MenuItem>

              <MenuItem value="Hyster">
                Hyster
              </MenuItem>

              <MenuItem value="Linde">
                Linde
              </MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="الموديل"
              value={form.model}
              onChange={(e) =>
                setForm({
                  ...form,
                  model: e.target.value,
                })
              }
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          إلغاء
        </Button>

        <Button
  variant="contained"
  onClick={async () => {
    console.log("Save clicked");
    console.log(form);

    await onSave(form);
  }}
>
  حفظ
</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditForkliftDialog;