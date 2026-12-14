import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

const LegendList = ({ items }) => (
  <Stack component="ul" spacing={1} sx={{ listStyle: 'none', m: 0, p: 0 }}>
    {items.map((item, index) => (
      <Box component="li" key={index} sx={{ fontSize: 15, lineHeight: 1.6 }}>
        <Box
          component="span"
          sx={{
            fontWeight: 700,
            color: item.color,
            textDecoration: 'underline',
          }}
        >
          {item.title}:
        </Box>{' '}
        <Box component="span">{item.description}</Box>
      </Box>
    ))}
  </Stack>
);

export default LegendList;
