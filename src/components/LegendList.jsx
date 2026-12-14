import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const LegendList = ({ items }) => (
  <Stack component="ul" spacing={1} sx={{ listStyle: 'none', m: 0, p: 0 }}>
    {items.map((item, index) => (
      <Box
        component="li"
        key={index}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 1.5,
          py: 1,
          borderRadius: '14px',
          bgcolor: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          fontSize: 14,
          lineHeight: 1.5,
        }}
      >
        <Box
          component="span"
          aria-hidden
          sx={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            bgcolor: item.color,
            border: '1.5px solid rgba(255, 255, 255, 0.45)',
            flexShrink: 0,
          }}
        />
        <Box component="span">
          <Box
            component="span"
            sx={{ fontWeight: 700, color: 'text.primary' }}
          >
            {item.title}:
          </Box>{' '}
          <Box component="span" sx={{ color: 'text.secondary' }}>
            {item.description}
          </Box>
        </Box>
      </Box>
    ))}
  </Stack>
);

export default LegendList;
