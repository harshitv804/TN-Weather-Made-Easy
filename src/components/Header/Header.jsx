import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';

const Header = () => (
  <AppBar
    position="sticky"
    color="inherit"
    elevation={0}
    sx={{
      bgcolor: 'rgba(14, 17, 22, 0.86)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid',
      borderColor: 'divider',
    }}
  >
    <Container maxWidth="lg">
      <Toolbar
        disableGutters
        sx={{ minHeight: 64, justifyContent: 'space-between' }}
      >
        <Box
          component="img"
          src="/tn-logo.svg"
          alt="TN Weather Made Easy"
          sx={{ height: 44, width: 'auto' }}
        />
        <Stack
          direction="row"
          spacing={0.75}
          sx={{
            alignItems: 'center',
            px: 1.5,
            py: 0.75,
            borderRadius: 999,
            bgcolor: '#0842A0',
            border: '1.5px solid rgba(173, 198, 255, 0.4)',
            color: '#D3E3FD',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          <Box
            aria-hidden
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: '#6DD58C',
              boxShadow: '0 0 0 3px rgba(109, 213, 140, 0.18)',
              animation: 'pulseDot 1.8s ease-in-out infinite',
            }}
          />
          LIVE
        </Stack>
      </Toolbar>
    </Container>
  </AppBar>
);

export default Header;
