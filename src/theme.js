import { createTheme } from '@mui/material/styles';

const primary = '#ADC6FF';
const onPrimary = '#002E69';
const primaryContainer = '#0842A0';
const secondary = '#9FCBFF';
const tertiary = '#D0BCFF';
const onSurface = '#E3E2E6';
const onSurfaceVariant = '#B0B4BE';
const outline = '#8E9099';
const outlineVariant = '#44474F';
const surfaceLowest = '#0B0E13';
const surfaceLow = '#171B21';
const surface = '#1D2128';
const surfaceHigh = '#272B33';
const surfaceHighest = '#32363F';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: primary,
      light: '#D3E3FD',
      dark: '#7BA6F5',
      contrastText: onPrimary,
    },
    secondary: {
      main: secondary,
      light: '#CDE5FF',
      dark: '#6FB4EE',
      contrastText: '#003354',
    },
    tertiary: {
      main: tertiary,
      light: '#EADDFF',
      dark: '#B39DDB',
      contrastText: '#3A1D6E',
    },
    error: { main: '#FFB4AB', dark: '#FF897D', contrastText: '#690005' },
    warning: { main: '#FFB951', dark: '#E09A2F', contrastText: '#432C00' },
    info: { main: '#9FCBFF', dark: '#6FB4EE', contrastText: '#003354' },
    success: { main: '#6DD58C', dark: '#4BB96B', contrastText: '#00391A' },
    background: { default: '#0E1116', paper: surfaceLow },
    text: { primary: onSurface, secondary: onSurfaceVariant },
    divider: outlineVariant,
    action: {
      hover: 'rgba(173, 198, 255, 0.08)',
      selected: 'rgba(173, 198, 255, 0.16)',
      disabled: 'rgba(227, 226, 230, 0.38)',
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
          backgroundColor: '#0E1116',
          color: onSurface,
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '::selection': { backgroundColor: 'rgba(173, 198, 255, 0.28)' },
        '*::-webkit-scrollbar': { width: 10, height: 10 },
        '*::-webkit-scrollbar-track': { backgroundColor: surfaceLowest },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: surfaceHighest,
          borderRadius: 999,
          border: '2px solid #0E1116',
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
            borderColor: 'rgba(173, 198, 255, 0.6)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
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
          '&:hover': { backgroundColor: 'rgba(173, 198, 255, 0.07)' },
          '&:active': { backgroundColor: 'rgba(173, 198, 255, 0.12)' },
          '&.Mui-focusVisible': { backgroundColor: 'rgba(173, 198, 255, 0.12)' },
          '&.Mui-expanded': { minHeight: 56 },
          '& .MuiAccordionSummary-expandIconWrapper': {
            color: primary,
            backgroundColor: 'rgba(173, 198, 255, 0.12)',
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
          '&:hover': { backgroundColor: '#C3D6FF' },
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
            borderColor: 'rgba(173, 198, 255, 0.65)',
            boxShadow: '0 14px 32px rgba(0, 0, 0, 0.42)',
          },
          '&:active': { transform: 'translateY(-1px) scale(0.985)' },
        },
      },
    },
    MuiCardActionArea: {
      styleOverrides: {
        focusHighlight: { backgroundColor: 'rgba(173, 198, 255, 0.16)' },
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
            '&:hover': { backgroundColor: '#C3D6FF' },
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
