import { createContext, useContext, useState, type ReactNode } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert, { type AlertColor } from "@mui/material/Alert";

type SnackbarContextType = {
  success: (msg: string) => void;
  error: (msg: string) => void;
  warn: (msg: string) => void;
};

const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined
);

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState<AlertColor>("info");
  const [message, setMessage] = useState("");

  const show = (msg: string, sev: AlertColor) => {
    setMessage(msg);
    setSeverity(sev);
    setOpen(true);
  };

  const success = (msg: string) => show(msg, "success");
  const error = (msg: string) => show(msg, "error");
  const warn = (msg: string) => show(msg, "warning");

  const handleClose = () => setOpen(false);

  return (
    <SnackbarContext.Provider value={{ success, error, warn }}>
      {children}

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity={severity} variant="filled">
          {message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
};

// Custom hook
export const useSnack = () => {
  const context = useContext(SnackbarContext);
  if (!context)
    throw new Error("useSnack must be used inside SnackbarProvider");
  return context;
};
