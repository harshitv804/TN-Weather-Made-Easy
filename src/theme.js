import { createTheme } from '@mui/material/styles';

const primary = '#0B57D0';
const onSurface = '#191C20';
const onSurfaceVariant = '#43474E';
const outlineVariant = '#C3C6CF';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: primary,
      light: '#3B6FD9',
      dark: '#0842A0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#00639B',
      light: '#3B82B8',
      dark: '#004A75',
      contrastText: '#ffffff',
    },
    error: { main: '#BA1A1A' },
    warning: { main: '#7D5700' },
    info: { main: '#00639B' },
    success: { main: '#146C2E' },
    background: { default: '#F7F9FF', paper: '#ffffff' },
    text: { primary: onSurface, secondary: onSurfaceVariant },
    divider: 'rgba(67, 71, 78, 0.16)',
    action: {
      hover: 'rgba(11, 87, 208, 0.06)',
      selected: 'rgba(11, 87, 208, 0.10)',
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily:
      '"Google Sans", "Google Sans Text", Roboto, "Segoe UI", system-ui, -apple-system, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontSize: '1.45rem', fontWeight: 600, letterSpacing: '-0.01em' },
    h3: { fontSize: '1.15rem', fontWeight: 600 },
    h4: { fontSize: '1rem', fontWeight: 600 },
    h5: { fontSize: '0.95rem', fontWeight: 600 },
    h6: { fontSize: '0.9rem', fontWeight: 600 },
    body1: { fontSize: '0.95rem', lineHeight: 1.65 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    subtitle1: { fontSize: '0.95rem', fontWeight: 600 },
    subtitle2: { fontSize: '0.875rem', fontWeight: 600 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: {
          backgroundColor: '#F7F9FF',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '::selection': { backgroundColor: 'rgba(11, 87, 208, 0.18)' },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { backgroundImage: 'none' },
        outlined: {
          border: 'none',
          backgroundColor: '#F1F4FB',
        },
      },
    },
    MuiAccordion: {
      defaultProps: { elevation: 0, disableGutters: true },
      styleOverrides: {
        root: {
          border: 'none',
          borderRadius: 20,
          backgroundColor: '#ffffff',
          boxShadow: 'none',
          backgroundImage: 'none',
          '&:before': { display: 'none' },
          '&.Mui-expanded': { margin: 0 },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          minHeight: 52,
          paddingLeft: 18,
          paddingRight: 14,
          borderRadius: 20,
          transition: 'background-color 150ms',
          '&:hover': { backgroundColor: 'rgba(11, 87, 208, 0.05)' },
          '&.Mui-focusVisible': { backgroundColor: 'rgba(11, 87, 208, 0.10)' },
          '&.Mui-expanded': { minHeight: 52 },
          '& .MuiAccordionSummary-expandIconWrapper': { color: onSurfaceVariant },
        },
        content: {
          marginTop: 14,
          marginBottom: 14,
          '&.Mui-expanded': { marginTop: 14, marginBottom: 14 },
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: { padding: '0 18px 18px' },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 20, alignItems: 'flex-start' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 20 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: 'none',
          borderRadius: 20,
          boxShadow: 'none',
          backgroundImage: 'none',
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiCardActionArea: {
      styleOverrides: {
        focusHighlight: { backgroundColor: 'rgba(11, 87, 208, 0.12)' },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600, borderRadius: 999 } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#ffffff',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: outlineVariant,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#73777F',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: primary,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { '&.Mui-focused': { color: primary } },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
  },
});

export default theme;
