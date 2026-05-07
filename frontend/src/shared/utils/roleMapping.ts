export const roleDisplayNames: { [key: string]: string } = {
  "ordinary_user": "Простой пользователь",
  "advanced_user": "Продвинутый пользователь",
  "administrator": "Администратор",
  "user": "Простой пользователь",
  "power_user": "Продвинутый пользователь",
  "admin": "Администратор",
};

export function getRoleDisplayName(roleId: number | string): string {
  const roleMap: { [key: number]: string } = {
    1: "Простой пользователь",
    2: "Продвинутый пользователь",
    3: "Администратор",
  };
  
  if (typeof roleId === "number") {
    return roleMap[roleId] || "Unknown";
  }
  
  return roleDisplayNames[roleId as string] || roleId;
}
