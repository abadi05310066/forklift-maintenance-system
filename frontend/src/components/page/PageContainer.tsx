import { Box } from "@mui/material";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const PageContainer = ({ children }: Props) => {
  return (
    <Box
      sx={{
        p: 3,
        width: "100%",
        maxWidth: 1800,
        mx: "auto",
      }}
    >
      {children}
    </Box>
  );
};

export default PageContainer;