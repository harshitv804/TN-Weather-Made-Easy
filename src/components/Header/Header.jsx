import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';

const Header = () => (
  <AppBar
    position="static"
    color="inherit"
    elevation={0}
    sx={{
      bgcolor: 'background.default',
      borderBottom: '1.5px solid',
      borderColor: 'divider',
    }}
  >
    <Container
      maxWidth={false}
      sx={{ maxWidth: 1320, mx: 'auto', px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Toolbar
        disableGutters
        sx={{ minHeight: 64, justifyContent: 'space-between' }}
      >
        <Box
          component="img"
          src="/tn-logo.svg"
          alt="TN Weather Made Easy"
          sx={{ height: { xs: 38, sm: 44 }, width: 'auto' }}
        />
        <Stack
          direction="row"
          spacing={0.75}
          sx={{
            alignItems: 'center',
            px: 1.5,
            py: 0.75,
            borderRadius: 999,
            bgcolor: '#D3E3FD',
            border: '1.5px solid rgba(11, 87, 208, 0.35)',
            color: '#041E49',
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
              bgcolor: '#146C2E',
              boxShadow: '0 0 0 3px rgba(20, 108, 46, 0.18)',
              animation: 'pulseDot 1.8s ease-in-out infinite',
            }}
          />
          Live
        </Stack>
      </Toolbar>
    </Container>
  </AppBar>
);

export default Header;
