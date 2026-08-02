import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../../store/authStore";

export default function useLogin() {
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleLogin = async (
    username: string,
    password: string
  ) => {
    try {
      setLoading(true);
      setError("");

      await login(username, password);

      navigate("/");
    } catch (err: any) {
      setError(
  err?.response?.data?.message ??
  "اسم المستخدم أو كلمة المرور غير صحيحة."
);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    handleLogin,
  };
}