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

    <Box sx={{ mt: 2 }}>
      <Typography variant="h3" component="h3" sx={{ mb: 1.5 }}>
        RainViewer Live Radar
      </Typography>
      <Box
        component="iframe"
        title="RainViewer live radar map"
        src="https://www.rainviewer.com/map.html?loc=11.2554,79.7835,7.021033032428457&oC=true&oCS=1&oF=1&c=9&o=83&lm=1&layer=radar&sm=1&sn=1&ts=2"
        loading="lazy"
        allowFullScreen
        sx={{
          display: 'block',
          width: '100%',
          height: '50vh',
          minHeight: 320,
          border: 0,
          borderRadius: 2,
          bgcolor: 'action.hover',
        }}
      />
    </Box>
  </Box>
);

export default ThirdPartyRadar;
