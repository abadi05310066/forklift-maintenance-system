import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  Snackbar,
  TextField,
} from "@mui/material";

import { useForkliftStore } from "../../store/forkliftStore";

import type {
  MaintenanceRecord,
  MaintenanceType,
} from "../../types/maintenance";

type Props = {
  open: boolean;
  onClose: () => void;
};

const AddMaintenanceDialog = ({
  open,
  onClose,
}: Props) => {
  const addMaintenance = useForkliftStore(
    (state) => state.addMaintenance
  );

  const [date, setDate] = useState("");
  const [hours, setHours] = useState(0);
  const [technician, setTechnician] =
    useState("");

  const [
    maintenanceType,
    setMaintenanceType,
  ] = useState<MaintenanceType>(
    "Periodic"
  );

  const [description, setDescription] =
    useState("");

  const [partsCost, setPartsCost] =
    useState(0);

  const [laborCost, setLaborCost] =
    useState(0);

  const [saved, setSaved] =
    useState(false);

  const total = partsCost + laborCost;

  const handleSave = () => {
    const record: MaintenanceRecord = {
      id: crypto.randomUUID(),

      forkliftId: "1",

      date,

      operatingHours: hours,

      technician,

      maintenanceType,

      description,

      engineOil: false,
      gearboxOil: false,
      hydraulicOil: false,

      oilFilter: false,
      airFilter: false,
      dieselFilter: false,

      battery: false,
      tires: false,
      forks: false,
      chains: false,
      brakes: false,
      steering: false,
      hydraulicSystem: false,
      electricalSystem: false,
      lights: false,

      spareParts: [],

      laborCost,

      externalCost: partsCost,

      notes: "",

      attachments: [],

      images: [],

      totalCost: total,
    };

    addMaintenance(record);

    setSaved(true);

    onClose();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>
          إضافة عملية صيانة
        </DialogTitle>

        <DialogContent>
          <Grid
            container
            spacing={2}
            sx={{ mt: 1 }}
          >
            <Grid
              item
              xs={12}
              md={6}
            >
              <TextField
                fullWidth
                type="date"
                label="التاريخ"
                value={date}
                onChange={(e) =>
                  setDate(
                    e.target.value
                  )
                }
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
            >
              <TextField
                fullWidth
                type="number"
                label="ساعات التشغيل"
                value={hours}
                onChange={(e) =>
                  setHours(
                    Number(
                      e.target.value
                    )
                  )
                }
              />
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
            >
              <TextField
                fullWidth
                select
                label="نوع الصيانة"
                value={maintenanceType}
                onChange={(e) =>
                  setMaintenanceType(
                    e.target
                      .value as MaintenanceType
                  )
                }
              >
                <MenuItem value="Periodic">
                  صيانة دورية
                </MenuItem>

                <MenuItem value="Emergency">
                  صيانة طارئة
                </MenuItem>

                <MenuItem value="Repair">
                  إصلاح
                </MenuItem>
              </TextField>
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
            >
              <TextField
                fullWidth
                label="الفني"
                value={technician}
                onChange={(e) =>
                  setTechnician(
                    e.target.value
                  )
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="وصف الصيانة"
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
              />
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
            >
              <TextField
                fullWidth
                type="number"
                label="تكلفة قطع الغيار"
                value={partsCost}
                onChange={(e) =>
                  setPartsCost(
                    Number(
                      e.target.value
                    )
                  )
                }
              />
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
            >
              <TextField
                fullWidth
                type="number"
                label="تكلفة العمالة"
                value={laborCost}
                onChange={(e) =>
                  setLaborCost(
                    Number(
                      e.target.value
                    )
                  )
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="إجمالي التكلفة"
                value={`${total} ريال`}
                InputProps={{
                  readOnly: true,
                }}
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
            onClick={handleSave}
          >
            حفظ
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={saved}
        autoHideDuration={2500}
        onClose={() =>
          setSaved(false)
        }
      >
        <Alert
          severity="success"
          variant="filled"
        >
          تمت إضافة عملية الصيانة بنجاح
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddMaintenanceDialog;