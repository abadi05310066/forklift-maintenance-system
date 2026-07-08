import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import LanguageSwitcher from './LanguageSwitcher';
import type { AppLanguage } from '../theme/theme';

type HeaderProps = {
  title: string;
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  onMenuClick: () => void;
  onLogout: () => void;
};

const Header = ({ title, language, setLanguage, onMenuClick, onLogout }: HeaderProps) => {
  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ bgcolor: 'background.paper' }}>
      <Toolbar sx={{ gap: 1.5 }}>
        <IconButton color="primary" edge="start" onClick={onMenuClick} sx={{ display: { md: 'none' } }}>
          <MenuIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {language === 'en' ? 'Enterprise maintenance oversight' : 'إدارة صيانة مؤسسية'}
          </Typography>
        </Box>
        <LanguageSwitcher language={language} onChange={setLanguage} />
        <IconButton color="primary" onClick={onLogout} aria-label="logout">
          <LogoutRoundedIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
