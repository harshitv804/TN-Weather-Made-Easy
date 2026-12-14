import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinkCard from '../../LinkCard.jsx';

const RADARS = [
  {
    title: 'Windy',
    description: 'Satellite & wind overlay',
    href: 'https://www.windy.com/-Satellite-satellite?satellite,11.559,79.565,8',
    logo: '/windy-logo.png',
  },
  {
    title: 'AccuWeather',
    description: 'Chennai weather radar',
    href: 'https://www.accuweather.com/en/in/chennai/206671/weather-radar/206671',
    logo: '/accu-logo.png',
  },
  {
    title: 'Rain Alarm',
    description: 'Live rain alerts',
    href: 'https://www.rain-alarm.com/',
    logo: '/rain-alarm.png',
  },
  {
    title: 'Zoom Earth',
    description: 'Live satellite & wind',
    href: 'https://zoom.earth/maps/satellite/#view=10.72416,78.30461,8z/overlays=wind',
    logo: '/zoom-earth.png',
  },
];

const ThirdPartyRadar = () => (
  <Box>
    <Typography variant="h3" component="h3" sx={{ mb: 1.5 }}>
      3rd Party Radars (Tamil Nadu)
    </Typography>
    <Box
      sx={{
        display: 'grid',
        gap: 1.5,
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)',
        },
      }}
    >
      {RADARS.map((radar) => (
        <LinkCard key={radar.title} {...radar} />
      ))}
    </Box>
  </Box>
);

export default ThirdPartyRadar;
