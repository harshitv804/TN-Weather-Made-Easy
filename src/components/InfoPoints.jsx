import Box from '@mui/material/Box';

const InfoPoints = ({ items, columns = 1 }) => (
  <Box
    component="ul"
    sx={{
      listStyle: 'none',
      m: 0,
      p: 0,
      display: 'grid',
      gap: 1,
      gridTemplateColumns:
        columns === 2 ? { xs: '1fr', sm: 'repeat(2, 1fr)' } : '1fr',
    }}
  >
    {items.map((item, index) => (
      <Box
        component="li"
        key={index}
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 1.25,
          fontSize: '0.875rem',
          lineHeight: 1.5,
          fontWeight: 500,
        }}
      >
        <Box
          aria-hidden
          sx={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            bgcolor: '#0B57D0',
            mt: '7px',
            flexShrink: 0,
          }}
        />
        <Box component="span">{item}</Box>
      </Box>
    ))}
  </Box>
);

export default InfoPoints;
