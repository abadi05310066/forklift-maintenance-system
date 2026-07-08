import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import type { AppLanguage } from '../theme/theme';

type LanguageSwitcherProps = {
  language: AppLanguage;
  onChange: (value: AppLanguage) => void;
};

const LanguageSwitcher = ({ language, onChange }: LanguageSwitcherProps) => {
  return (
    <ToggleButtonGroup
      value={language}
      exclusive
      onChange={(_, value) => value && onChange(value)}
      size="small"
      color="primary"
    >
      <ToggleButton value="en">EN</ToggleButton>
      <ToggleButton value="ar">العربية</ToggleButton>
    </ToggleButtonGroup>
  );
};

export default LanguageSwitcher;
