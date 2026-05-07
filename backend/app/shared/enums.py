from enum import Enum


class RoleName(str, Enum):
    USER = "ordinary_user"
    POWER_USER = "advanced_user"
    ADMIN = "administrator"
