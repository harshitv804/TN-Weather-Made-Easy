import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import RadarRoundedIcon from '@mui/icons-material/RadarRounded';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LinkCard from '../../LinkCard.jsx';

const RADARS = [
  {
    title: 'Windy',
    description: 'Satellite & wind overlay',
    href: 'https://www.windy.com/-Satellite-satellite?satellite,11.559,79.565,8',
    logo: '/windy-logo.png',
    tone: 'primary',
  },
  {
    title: 'AccuWeather',
    description: 'Chennai weather radar',
    href: 'https://www.accuweather.com/en/in/chennai/206671/weather-radar/206671',
    logo: '/accu-logo.png',
    tone: 'secondary',
  },
  {
    title: 'Rain Alarm',
    description: 'Live rain alerts',
    href: 'https://www.rain-alarm.com/',
    logo: '/rain-alarm.png',
    tone: 'tertiary',
  },
  {
    title: 'Zoom Earth',
    description: 'Live satellite & wind',
    href: 'https://zoom.earth/maps/satellite/#view=10.72416,78.30461,8z/overlays=wind',
    logo: '/zoom-earth.png',
    tone: 'neutral',
  },
];

const ThirdPartyRadar = () => (
  <Box>
    <Stack
      direction="row"
      spacing={1.25}
      sx={{ alignItems: 'center', mb: 1.5 }}
    >
      <Box
        aria-hidden
        sx={{
          width: 34,
          height: 34,
          borderRadius: '12px',
          bgcolor: 'rgba(173, 198, 255, 0.14)',
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <RadarRoundedIcon sx={{ fontSize: 20 }} />
      </Box>
      <Typography variant="h3" component="h3">
        3rd Party Radars (Tamil Nadu)
      </Typography>
    </Stack>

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

    <Paper
      variant="outlined"
      sx={{
        mt: 2.5,
        p: 1.5,
        borderRadius: '24px',
        bgcolor: 'background.paper',
      }}
    >
      <Stack
        direction="row"
        spacing={1.25}
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 1.5,
          px: 0.5,
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
          <Box
            aria-hidden
            sx={{
              width: 34,
              height: 34,
              borderRadius: '12px',
              bgcolor: 'rgba(208, 188, 255, 0.16)',
              color: 'tertiary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RadarRoundedIcon sx={{ fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="h3" component="h3">
              RainViewer Live Radar
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Interactive precipitation map over Tamil Nadu
            </Typography>
          </Box>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Chip
            size="small"
            label="LIVE"
            sx={{
              bgcolor: 'rgba(109, 213, 140, 0.12)',
              color: 'success.main',
              borderColor: 'rgba(109, 213, 140, 0.4)',
              letterSpacing: '0.05em',
              fontSize: 11,
            }}
          />
          <Box
            component="a"
            href="https://www.rainviewer.com/map.html?loc=11.2554,79.7835,7.021033032428457&oC=true&oCS=1&oF=1&c=9&o=83&lm=1&layer=radar&sm=1&sn=1&ts=2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open RainViewer in a new tab"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              borderRadius: '50%',
              color: 'primary.main',
              bgcolor: 'rgba(173, 198, 255, 0.12)',
              transition: 'transform 140ms, background-color 150ms',
              '&:hover': { bgcolor: 'rgba(173, 198, 255, 0.2)' },
              '&:active': { transform: 'scale(0.9)' },
            }}
          >
            <OpenInNewRoundedIcon sx={{ fontSize: 17 }} />
          </Box>
        </Stack>
      </Stack>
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
          border: '1.5px solid',
          borderColor: 'divider',
          borderRadius: '18px',
          bgcolor: 'background.default',
        }}
      />
    </Paper>
  </Box>
);

export default ThirdPartyRadar;
