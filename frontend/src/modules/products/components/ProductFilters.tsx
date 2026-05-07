import { TextField } from "@mui/material";

export function ProductFilters({ value, onChange, label }: { value: string; onChange: (value: string) => void; label?: string }) {
  return (
    <TextField
      label={label || "Поиск"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
      sx={{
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
        "& .MuiInputLabel-root": { color: "rgba(0, 0, 0, 0.6)" },
        "& .MuiInputLabel-root.Mui-focused": { color: "#00ad37" },
      }}
    />
  );
}
