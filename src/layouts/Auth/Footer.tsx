import { Typography } from "@mui/material";

const Footer: React.FC = () => {
  return (
    <footer className="p-4 flex justify-center">
      <Typography variant="button" align="center" className="w-ful">
        @ {new Date()?.getFullYear()} Galas IT Solutions. All Rights Reserved
      </Typography>
    </footer>
  );
};

export default Footer;
