import { SxProps, Theme } from "@mui/material";

export const modalTextFieldSx: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "rgba(0, 0, 0, 0.23)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(0, 0, 0, 0.23)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#00ad37",
    },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(0, 0, 0, 0.6)",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#00ad37",
  },
};
