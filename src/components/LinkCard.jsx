import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const LinkCard = ({ href, title, description, logo }) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardActionArea
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ p: 1.5, height: '100%' }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        {logo && (
          <Box
            component="img"
            src={logo}
            alt=""
            loading="lazy"
            sx={{
              width: 40,
              height: 40,
              objectFit: 'contain',
              borderRadius: 1.5,
              flexShrink: 0,
            }}
          />
        )}
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" noWrap>
            {title}
          </Typography>
          {description && (
            <Typography variant="caption" color="text.secondary">
              {description}
            </Typography>
          )}
        </Box>
      </Stack>
    </CardActionArea>
  </Card>
);

export default LinkCard;
