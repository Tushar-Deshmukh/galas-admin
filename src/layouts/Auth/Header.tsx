import { AppBar, Box, Link, Typography } from "@mui/material";
import logo from "../../assets/images/logo.png";

const Header: React.FC = () => {
  return (
    <AppBar position="relative" color="transparent" variant="outlined">
      <Box className="py-2 px-4">
        <Link href="#" underline="none" className="flex items-center gap-2">
          <img src={logo} alt="logo" className="w-10" />
          <Typography variant="button">Galas It Solutions</Typography>
        </Link>
      </Box>
    </AppBar>
  );
};

export default Header;
