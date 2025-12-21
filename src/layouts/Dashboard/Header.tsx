import {
  AppBar,
  Avatar,
  Box,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { truncateEmail } from "../../utils/helper";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeMode } from "../../context/ThemeContext";
import authService from "../../services/auth_service";
import { useSnack } from "../../context/SnackbarContext";

type HeaderProps = {
  onMenuClick: () => void;
};

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const snack = useSnack();
  const { user, logout } = useAuth();
  const { mode, toggleMode } = useThemeMode();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      const res = await authService.logout();
      if (res.status === "failure") {
        snack.error(res.message || "Unable to logout");
        return;
      }

      snack.success(res?.message || "Logout Successfully!");
      handleClose();
      logout();
    } catch (error: any) {
      snack.error(error?.response?.data?.message);
    }
  };

  return (
    <AppBar position="relative" variant="outlined">
      <Box className="flex justify-between md:justify-end items-center">
        <Box className="md:hidden">
          <IconButton onClick={onMenuClick}>
            <MenuIcon />
          </IconButton>
        </Box>

        <Box className="p-2 flex items-center justify-end gap-2">
          <Tooltip title="Toggle theme">
            <IconButton onClick={toggleMode}>
              {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>

          <IconButton onClick={handleOpen}>
            <Avatar>
              <PersonIcon fontSize="small" />
            </Avatar>
          </IconButton>

          <Box>
            <Typography variant="body2" color="textPrimary">
              Admin
            </Typography>

            <Typography variant="caption" color="secondary">
              {user?.email ? truncateEmail(user.email) : ""}
            </Typography>
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
          >
            <MenuItem onClick={handleLogout}>
              <LogoutIcon fontSize="small" style={{ marginRight: 8 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Box>
    </AppBar>
  );
};

export default Header;
