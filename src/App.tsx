import AppRouter from "./AppRouter";
import { AuthProvider } from "./context/AuthContext";
import { SnackbarProvider } from "./context/SnackbarContext";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";

function App() {
  return (
    <div>
      <AuthProvider>
        <SnackbarProvider>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <AppRouter />
          </LocalizationProvider>
        </SnackbarProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
