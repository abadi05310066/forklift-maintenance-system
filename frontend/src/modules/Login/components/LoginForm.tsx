import { useState } from "react";
import { useForm } from "react-hook-form";

import type { AppLanguage } from "../../../theme/theme";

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
  
} from "@mui/material";

import {
  Login as LoginIcon,
  PersonOutline,
  LockOutlined,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

type LoginFormValues = {
  username: string;
  password: string;
};

type LoginFormProps = {
  language: AppLanguage;
  onLogin: (
    username: string,
    password: string
  ) => Promise<void>;
};

export default function LoginForm({
  
  onLogin,
}: LoginFormProps) {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(
    null
  );

  const [showPassword, setShowPassword] =
    useState(false);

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

  const onSubmit = async (
    data: LoginFormValues
  ) => {
    try {
      setLoading(true);
      setError(null);

      await onLogin(
        data.username,
        data.password
      );
    } catch (err: any) {
      setError(
        err?.response?.data?.message ??
          "اسم المستخدم أو كلمة المرور غير صحيحة."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Stack spacing={1.5}>
        {error && (
          <Alert severity="error">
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
        />

        <TextField
          label="كلمة المرور"
          type={
            showPassword ? "text" : "password"
          }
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
                  onClick={() =>
                    setShowPassword((v) => !v)
                  }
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
        />

        <Stack
          direction="row"
          justifyContent="space-between"
        >
          <FormControlLabel
            control={<Checkbox />}
            label="تذكرني"
          />

          <Link href="#">
            نسيت كلمة المرور؟
          </Link>
        </Stack>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          startIcon={<LoginIcon />}
          disabled={loading}
        >
          {loading
            ? "جاري تسجيل الدخول..."
            : "تسجيل الدخول"}
        </Button>
      </Stack>
    </Box>
  );
}