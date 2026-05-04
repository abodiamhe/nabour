import { createTheme } from '@mui/material/styles';
import { pink } from '@mui/material/colors';

const theme = createTheme({
  typography: {
    // useNextVariants removed, MUI v5 already defaults to modern variants
  },
  palette: {
    mode: 'light', // replaces `type: 'light'`
    primary: {
      light: '#5c67a3',
      main: '#3f4771',
      dark: '#2e355b',
      contrastText: '#fff',
    },
    secondary: {
      light: '#ff79b0',
      main: '#ff4081',
      dark: '#c60055',
      contrastText: '#000',
    },
    // custom fields
    openTitle: '#3f4771',
    protectedTitle: pink[400],
  },
});

export default theme;
