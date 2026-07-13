import { useMemo, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import AppRoutes from './routes/AppRoutes';
import { getAppTheme, type AppLanguage } from './theme/theme';

function App() {
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [isAuthenticated, setIsAuthenticated] = useState(
  localStorage.getItem("authenticated") === "true"
);

  const theme = useMemo(() => getAppTheme(language === 'ar' ? 'rtl' : 'ltr'), [language]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <AppRoutes
            language={language}
            setLanguage={setLanguage}
            isAuthenticated={isAuthenticated}
            onLogin={() => {
  localStorage.setItem("authenticated", "true");
  setIsAuthenticated(true);
}}
            onLogout={() => {
  localStorage.removeItem("authenticated");
  setIsAuthenticated(false);
}}
          />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
