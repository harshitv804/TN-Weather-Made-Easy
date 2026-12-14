import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

const Footer = () => (
  <Box
    component="footer"
    sx={{ py: 3, mt: 2, borderTop: '1px solid', borderColor: 'divider' }}
  >
    <Container
      maxWidth={false}
      sx={{ maxWidth: 1320, mx: 'auto', px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Typography variant="body2" color="text.secondary" align="center">
        &copy; {new Date().getFullYear()} Maintained by{' '}
        <Link
          href="https://github.com/harshitv804"
          target="_blank"
          rel="noopener noreferrer"
        >
          Harshit V
        </Link>{' '}
        and AI.
      </Typography>
    </Container>
  </Box>
);

export default Footer;
