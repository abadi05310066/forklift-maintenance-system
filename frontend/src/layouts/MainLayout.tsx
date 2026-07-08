import { useState, type ReactNode } from 'react';
import { Box, Drawer, useMediaQuery, useTheme } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import type { AppLanguage } from '../theme/theme';

type MainLayoutProps = {
  children: ReactNode;
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  onLogout: () => void;
};

const MainLayout = ({ children, language, setLanguage, onLogout }: MainLayoutProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen((open) => !open);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box sx={{ display: { xs: 'none', md: 'block' }, width: 280, flexShrink: 0 }}>
        <Sidebar
          language={language}
          currentPath={location.pathname}
          open={mobileOpen}
          onClose={handleDrawerToggle}
          onLogout={onLogout}
        />
      </Box>
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: 280,
            },
          }}
        >
          <Sidebar
            language={language}
            currentPath={location.pathname}
            open={mobileOpen}
            onClose={handleDrawerToggle}
            onLogout={onLogout}
          />
        </Drawer>
      ) : null}
      <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Header
          language={language}
          setLanguage={setLanguage}
          onMenuClick={handleDrawerToggle}
          onLogout={onLogout}
          title={language === 'en' ? 'Oscar OMMS' : 'أوسكار OMMS'}
        />
        <Box component="section" sx={{ p: { xs: 2, md: 3 } }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
