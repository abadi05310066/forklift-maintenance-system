import { Chip } from "@mui/material";

type Props = {
  status: "Working" | "Maintenance" | "Stopped";
};

const StatusChip = ({ status }: Props) => {
  switch (status) {
    case "Working":
      return (
        <Chip
          label="تعمل"
          color="success"
          size="small"
        />
      );

    case "Maintenance":
      return (
        <Chip
          label="تحت الصيانة"
          color="warning"
          size="small"
        />
      );

    default:
      return (
        <Chip
          label="متوقفة"
          color="error"
          size="small"
        />
      );
  }
};

export default StatusChip;