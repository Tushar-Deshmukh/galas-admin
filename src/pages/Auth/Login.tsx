import {
  Card,
  Container,
  InputAdornment,
  TextField,
  Typography,
  Box,
  Button,
  CircularProgress,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import HttpsIcon from "@mui/icons-material/Https";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import authService from "../../services/auth_service";
import { useSnack } from "../../context/SnackbarContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const loginSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

type FormValues = {
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(loginSchema),
  });

  const snack = useSnack();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await authService.login(data);

      if (response.status === "failure" || !response.data) {
        snack.error(response.message || "Login failed");
        return;
      }

      snack.success("Login Successfully!");
      await login();

      navigate("/dashboard");
    } catch (error: any) {
      console.log("error", error);
      snack.error(error?.response?.data?.message);
    }
  };

  return (
    <Container
      maxWidth="xl"
      className="flex flex-1 flex-col h-full justify-center items-center"
    >
      <Card className="p-4 w-full max-w-lg">
        <Typography variant="h4" fontWeight={600}>
          Admin Portal
        </Typography>
        <Typography
          variant="overline"
          sx={{ color: "LinkText" }}
          className="font-mono text-grat-400"
        >
          Sign in to continue to the dashboard
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Box className="mb-3">
            <label htmlFor="email" className="text-sm">
              Email
            </label>
            <TextField
              variant="outlined"
              type="email"
              placeholder="Enter your email"
              className="w-full"
              size="small"
              {...register("email")}
              error={!!errors?.email}
              helperText={errors.email?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box className="mb-3">
            <label htmlFor="email" className="text-sm">
              Password
            </label>
            <TextField
              variant="outlined"
              type="password"
              placeholder="Enter your password"
              className="w-full"
              size="small"
              {...register("password")}
              error={!!errors?.password}
              helperText={errors.password?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <HttpsIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Button
            variant="contained"
            color="primary"
            size="medium"
            className="w-full"
            type="submit"
            loading={isSubmitting}
            loadingIndicator={<CircularProgress size={20} />}
          >
            Login
          </Button>
        </form>
      </Card>
    </Container>
  );
};

export default Login;
