import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  Login as LoginIcon,
  PersonOutline,
  LockOutlined,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import useLogin from "../hooks/useLogin";

type LoginFormValues = {
  username: string;
  password: string;
};

export default function LoginForm() {
  const { handleLogin, loading, error } = useLogin();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    await handleLogin(data.username, data.password);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={1.5}>
        {error && (
          <Alert
            severity="error"
            sx={{
              borderRadius: 2,
            }}
          >
            {error}
          </Alert>
        )}

        <TextField
          label="اسم المستخدم"
          fullWidth
          size="small"
          {...register("username", {
            required: "اسم المستخدم مطلوب",
          })}
          error={!!errors.username}
          helperText={errors.username?.message}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonOutline fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2.5,
              background: "rgba(255,255,255,.05)",
              backdropFilter: "blur(12px)",

              "& fieldset": {
                borderColor: "rgba(255,255,255,.15)",
              },

              "&:hover fieldset": {
                borderColor: "#6C63FF",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#6C63FF",
                borderWidth: 2,
              },
            },

            "& .MuiOutlinedInput-input": {
              padding: "11px 14px",
              fontSize: 14,
              color: "#fff",
            },

            "& label": {
              color: "rgba(255,255,255,.72)",
            },

            "& label.Mui-focused": {
              color: "#fff",
            },
          }}
        />

        <TextField
          label="كلمة المرور"
          type={showPassword ? "text" : "password"}
          fullWidth
          size="small"
          {...register("password", {
            required: "كلمة المرور مطلوبة",
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockOutlined fontSize="small" />
              </InputAdornment>
            ),

            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => setShowPassword((v) => !v)}
                  edge="end"
                  sx={{
                    color: "rgba(255,255,255,.75)",
                  }}
                >
                  {showPassword ? (
                    <VisibilityOff fontSize="small" />
                  ) : (
                    <Visibility fontSize="small" />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2.5,
              background: "rgba(255,255,255,.05)",
              backdropFilter: "blur(12px)",

              "& fieldset": {
                borderColor: "rgba(255,255,255,.15)",
              },

              "&:hover fieldset": {
                borderColor: "#6C63FF",
              },

              "&.Mui-focused fieldset": {
                borderColor: "#6C63FF",
                borderWidth: 2,
              },
            },

            "& .MuiOutlinedInput-input": {
              padding: "11px 14px",
              fontSize: 14,
              color: "#fff",
            },

            "& label": {
              color: "rgba(255,255,255,.72)",
            },

            "& label.Mui-focused": {
              color: "#fff",
            },
          }}
        />

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <FormControlLabel
            sx={{ m: 0 }}
            control={
              <Checkbox
                size="small"
                sx={{
                  color: "rgba(255,255,255,.70)",
                  "&.Mui-checked": {
                    color: "#6C63FF",
                  },
                }}
              />
            }
            label={
              <Typography
                sx={{
                  color: "rgba(255,255,255,.85)",
                  fontSize: 12,
                }}
              >
                تذكرني
              </Typography>
            }
          />

          <Link
            href="#"
            underline="hover"
            sx={{
              color: "#CFCBFF",
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            نسيت كلمة المرور؟
          </Link>
        </Stack>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          startIcon={<LoginIcon />}
          disabled={loading}
          sx={{
            py: 1.15,
            borderRadius: 3,
            fontSize: 14,
            fontWeight: 700,
            textTransform: "none",

            background:
              "linear-gradient(90deg,#6C63FF 0%,#4A6CFF 55%,#FF8A00 100%)",

            boxShadow:
              "0 10px 25px rgba(76,92,255,.35)",

            transition: ".3s",

            "&:hover": {
              transform: "translateY(-2px)",

              boxShadow:
                "0 16px 35px rgba(76,92,255,.45)",

              background:
                "linear-gradient(90deg,#5C52FF 0%,#3D61FF 55%,#FF7A00 100%)",
            },
          }}
        >
          {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
        </Button>
      </Stack>
    </Box>
  );
}