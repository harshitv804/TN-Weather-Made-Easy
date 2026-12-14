import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

const Footer = () => (
  <Box component="footer" sx={{ py: 3 }}>
    <Container maxWidth="lg">
      <Typography variant="body2" color="text.secondary" align="center">
        &copy; {new Date().getFullYear()} Maintained by{' '}
        <Link
          href="https://github.com/harshitv804"
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          color="primary"
        >
          Harshit V
        </Link>{' '}
        x AI
      </Typography>
    </Container>
  </Box>
);

export default Footer;
