import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';

const Header = () => (
  <AppBar
    position="sticky"
    color="inherit"
    elevation={0}
    sx={{
      bgcolor: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid',
      borderColor: 'divider',
    }}
  >
    <Container maxWidth="lg">
      <Toolbar
        disableGutters
        sx={{ minHeight: 64, justifyContent: 'center' }}
      >
        <Box
          component="img"
          src="/tn-logo.svg"
          alt="TN Weather Made Easy"
          sx={{ height: 48, width: 'auto' }}
        />
      </Toolbar>
    </Container>
  </AppBar>
);

export default Header;
