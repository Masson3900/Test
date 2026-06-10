import { Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import { NavLink } from "react-router-dom";

export function Sidebar({ open, role }: { open: boolean; role: string | null }) {
  const isAdmin = role === "admin" || role === "administrator";
  const isPowerOrAdmin = isAdmin || role === "power_user" || role === "advanced_user";
  const allMenu = [
    { to: "/home", label: "Главная страница", visible: true },
    { to: "/categories", label: "Категории", visible: isPowerOrAdmin },
    { to: "/users", label: "Пользователи", visible: isAdmin },
  ];
  const menu = allMenu.filter((m) => m.visible);

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: open ? 260 : 0,
        flexShrink: 0,
        transition: "width 0.3s ease",
        "& .MuiDrawer-paper": {
          width: open ? 260 : 0,
          overflowX: "hidden",
          boxSizing: "border-box",
          mt: 8,
          backgroundColor: "#017827",
          borderRight: "none",
          transition: "width 0.3s ease",
        },
      }}
    >
      <List sx={{ px: 1, py: 2 }}>
        {menu.map((item) => (
          <ListItemButton
            key={item.to}
            component={NavLink}
            to={item.to}
            end={item.to === "/home"}
            sx={{
              mb: 1,
              borderRadius: 1,
              backgroundColor: "#e4e800",
              color: "#000",
              fontWeight: 700,
              "&:hover": { backgroundColor: "white" },
              "&.active": {
                backgroundColor: "white",
                boxShadow: "inset 0 0 0 2px #000",
              },
            }}
          >
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ fontWeight: 700, color: "#000" }}
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
