import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const SectionCard = ({ title, children }) => (
  <Paper
    component="section"
    variant="outlined"
    sx={{
      p: { xs: 2, sm: 3, md: 4 },
      borderRadius: { xs: '22px', sm: '28px' },
      animation: 'riseIn 420ms cubic-bezier(0.2, 0, 0, 1) both',
    }}
  >
    <Typography
      variant="h2"
      component="h2"
      align="center"
      sx={{
        color: 'primary.main',
        mb: { xs: 2, sm: 2.5, md: 3 },
        fontSize: { xs: '1.25rem', sm: '1.45rem' },
      }}
    >
      {title}
    </Typography>
    <Stack spacing={{ xs: 2, sm: 2.5, md: 3 }}>{children}</Stack>
  </Paper>
);

export default SectionCard;
