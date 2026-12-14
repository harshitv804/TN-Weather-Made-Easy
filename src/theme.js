import { createTheme } from '@mui/material/styles';

const primary = '#0B57D0';
const onPrimary = '#FFFFFF';
const primaryContainer = '#D3E3FD';
const secondary = '#00639B';
const tertiary = '#6750A4';
const onSurface = '#191C20';
const onSurfaceVariant = '#43474E';
const outline = '#73777F';
const outlineVariant = '#AEB3BD';
const surfaceLowest = '#FFFFFF';
const surfaceLow = '#F1F4FB';
const surface = '#FFFFFF';
const surfaceHigh = '#E8EEF9';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: primary,
      light: '#3B6FD9',
      dark: '#0842A0',
      contrastText: onPrimary,
    },
    secondary: {
      main: secondary,
      light: '#3B82B8',
      dark: '#004A75',
      contrastText: '#FFFFFF',
    },
    tertiary: {
      main: tertiary,
      light: '#8B75BC',
      dark: '#4F378B',
      contrastText: '#FFFFFF',
    },
    error: { main: '#BA1A1A', dark: '#93000A', contrastText: '#FFFFFF' },
    warning: { main: '#7D5700', dark: '#5C4000', contrastText: '#FFFFFF' },
    info: { main: '#00639B', dark: '#004A75', contrastText: '#FFFFFF' },
    success: { main: '#146C2E', dark: '#0E4F21', contrastText: '#FFFFFF' },
    background: { default: '#F7F9FF', paper: surfaceLowest },
    text: { primary: onSurface, secondary: onSurfaceVariant },
    divider: outlineVariant,
    action: {
      hover: 'rgba(11, 87, 208, 0.06)',
      selected: 'rgba(11, 87, 208, 0.12)',
      disabled: 'rgba(25, 28, 32, 0.38)',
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
          color: onSurface,
          overflowX: 'hidden',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '::selection': { backgroundColor: 'rgba(11, 87, 208, 0.18)' },
        '*::-webkit-scrollbar': { width: 10, height: 10 },
        '*::-webkit-scrollbar-track': { backgroundColor: '#EEF2F9' },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: '#C3C6CF',
          borderRadius: 999,
          border: '2px solid #EEF2F9',
        },
        '@keyframes riseIn': {
          from: { opacity: 0, transform: 'translateY(16px) scale(0.985)' },
          to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
        '@keyframes pulseDot': {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.4, transform: 'scale(0.75)' },
        },
        '@keyframes spin': {
          to: { transform: 'rotate(360deg)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { backgroundImage: 'none' },
        outlined: {
          border: `1.5px solid ${outlineVariant}`,
          backgroundColor: surfaceLow,
        },
      },
    },
    MuiAccordion: {
      defaultProps: { elevation: 0, disableGutters: true },
      styleOverrides: {
        root: {
          border: `1.5px solid ${outlineVariant}`,
          borderRadius: 20,
          backgroundColor: surface,
          boxShadow: 'none',
          backgroundImage: 'none',
          transition:
            'border-color 180ms cubic-bezier(0.2, 0, 0, 1), box-shadow 180ms cubic-bezier(0.2, 0, 0, 1), transform 180ms cubic-bezier(0.2, 0, 0, 1)',
          '&:before': { display: 'none' },
          '&.Mui-expanded': {
            margin: 0,
            borderColor: 'rgba(11, 87, 208, 0.55)',
            boxShadow: '0 10px 26px rgba(11, 87, 208, 0.12)',
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          minHeight: 56,
          paddingLeft: 18,
          paddingRight: 14,
          borderRadius: 20,
          transition: 'background-color 150ms',
          '&:hover': { backgroundColor: 'rgba(11, 87, 208, 0.05)' },
          '&:active': { backgroundColor: 'rgba(11, 87, 208, 0.10)' },
          '&.Mui-focusVisible': { backgroundColor: 'rgba(11, 87, 208, 0.10)' },
          '&.Mui-expanded': { minHeight: 56 },
          '& .MuiAccordionSummary-expandIconWrapper': {
            flexShrink: 0,
            marginLeft: 8,
            color: primary,
            backgroundColor: 'rgba(11, 87, 208, 0.10)',
            borderRadius: '50%',
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition:
              'transform 260ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms',
          },
          '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
            backgroundColor: primaryContainer,
          },
        },
        content: {
          minWidth: 0,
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
        root: {
          borderRadius: 999,
          paddingInline: 20,
          transition:
            'transform 140ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms, border-color 150ms',
          '&:active': { transform: 'scale(0.96)' },
        },
        contained: {
          backgroundColor: primary,
          color: onPrimary,
          '&:hover': { backgroundColor: '#0842A0' },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          transition:
            'transform 140ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms',
          '&:active': { transform: 'scale(0.9)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1.5px solid ${outlineVariant}`,
          borderRadius: 22,
          boxShadow: 'none',
          backgroundImage: 'none',
          backgroundColor: surface,
          transition:
            'transform 200ms cubic-bezier(0.2, 0, 0, 1), border-color 200ms, box-shadow 200ms, background-color 200ms',
          '&:hover': {
            transform: 'translateY(-3px)',
            borderColor: 'rgba(11, 87, 208, 0.55)',
            boxShadow: '0 14px 30px rgba(11, 87, 208, 0.14)',
          },
          '&:active': { transform: 'translateY(-1px) scale(0.985)' },
        },
      },
    },
    MuiCardActionArea: {
      styleOverrides: {
        focusHighlight: { backgroundColor: 'rgba(11, 87, 208, 0.14)' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 999,
          border: `1px solid ${outlineVariant}`,
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: { gap: 8, flexWrap: 'wrap' },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          border: `1.5px solid ${outlineVariant} !important`,
          borderRadius: '999px !important',
          padding: '7px 16px',
          color: onSurface,
          backgroundColor: surface,
          fontWeight: 600,
          textTransform: 'none',
          transition:
            'background-color 180ms, color 180ms, border-color 180ms, transform 140ms cubic-bezier(0.2, 0, 0, 1)',
          '&:hover': {
            backgroundColor: surfaceHigh,
            borderColor: outline,
          },
          '&:active': { transform: 'scale(0.96)' },
          '&.Mui-selected': {
            backgroundColor: primary,
            color: onPrimary,
            borderColor: primary,
            '&:hover': { backgroundColor: '#0842A0' },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: surface,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: outlineVariant },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: outline },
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
        root: { fontWeight: 600, color: primary },
      },
    },
  },
});

export default theme;
