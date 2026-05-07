import MenuIcon from "@mui/icons-material/Menu";
import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";

const appName = import.meta.env.VITE_APP_NAME || "Product Catalog";

export function Header({
  username,
  name,
  surname,
  onLogout,
  onToggleSidebar,
}: {
  username: string | null;
  name: string | null;
  surname: string | null;
  onLogout: () => void;
  onToggleSidebar: () => void;
}) {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#017827" }}>
      <Toolbar>
        <IconButton onClick={onToggleSidebar} edge="start" sx={{ mr: 1, color: "#e4e800" }} aria-label="Toggle menu">
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>{appName}</Typography>
        <Box
          sx={{
            mr: 2,
            px: 1.5,
            py: 0.5,
            backgroundColor: "#fff",
            border: "1px solid #e4e800",
            borderRadius: 1,
            color: "#000",
            fontWeight: 700,
          }}
        >
          {name && surname && name !== "null" && surname !== "null" && name !== "undefined" && surname !== "undefined"
            ? `${name} ${surname} (${username})`
            : (username || "guest")}
        </Box>
        <Button
          onClick={onLogout}
          sx={{
            backgroundColor: "#e4e800",
            color: "#000",
            fontWeight: 700,
            "&:hover": { backgroundColor: "#c1c402" },
          }}
        >
          Выход
        </Button>
      </Toolbar>
    </AppBar>
  );
}
