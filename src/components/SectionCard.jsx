import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const SectionCard = ({ title, children }) => (
  <Paper
    component="section"
    variant="outlined"
    sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: 3 }}
  >
    <Typography
      variant="h2"
      component="h2"
      align="center"
      sx={{ color: 'primary.main', mb: 2 }}
    >
      {title}
    </Typography>
    <Stack spacing={2}>{children}</Stack>
  </Paper>
);

export default SectionCard;
