
import { createTheme } from '@mui/material/styles';
import { deepPurple, red } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: deepPurple[500],
    },
    secondary: {
      main: red[500],
    },
  },
});

export default theme;
