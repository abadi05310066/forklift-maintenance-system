import { useEffect, useMemo, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { CacheProvider } from "@emotion/react";

import AppRoutes from "./routes/AppRoutes";
import { getAppTheme, type AppLanguage } from "./theme/theme";
import { rtlCache, ltrCache } from "./theme/rtlCache";
import { useAuthStore } from "./store/authStore";

function App() {
  const [language, setLanguage] = useState<AppLanguage>("en");

  const {
    isAuthenticated,
    login,
    logout,
  } = useAuthStore();

  const direction = language === "ar" ? "rtl" : "ltr";

  const theme = useMemo(
    () => getAppTheme(direction),
    [direction]
  );

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
  }, [direction, language]);

  return (
    <CacheProvider value={direction === "rtl" ? rtlCache : ltrCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <BrowserRouter>
          <AppRoutes
            language={language}
            setLanguage={setLanguage}
            isAuthenticated={isAuthenticated}
            onLogin={login}
            onLogout={logout}
          />
        </BrowserRouter>
      </ThemeProvider>
    </CacheProvider>
  );
}

export default App;