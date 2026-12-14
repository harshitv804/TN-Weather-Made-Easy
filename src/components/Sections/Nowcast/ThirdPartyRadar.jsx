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
    description: 'Satellite and wind overlay',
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
    description: 'Live satellite and wind map',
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
          bgcolor: 'rgba(11, 87, 208, 0.12)',
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <RadarRoundedIcon sx={{ fontSize: 20 }} />
      </Box>
      <Typography variant="h3" component="h3">
        Third-party radars for Tamil Nadu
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
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.25}
        sx={{
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between',
          mb: 1.5,
          px: 0.5,
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Box
            aria-hidden
            sx={{
              width: 34,
              height: 34,
              borderRadius: '12px',
              bgcolor: 'rgba(103, 80, 164, 0.12)',
              color: 'tertiary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <RadarRoundedIcon sx={{ fontSize: 20 }} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h3" component="h3">
              RainViewer live radar
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Interactive rain map of Tamil Nadu
            </Typography>
          </Box>
        </Stack>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', flexShrink: 0 }}
        >
          <Chip
            size="small"
            label="Live"
            sx={{
              bgcolor: 'rgba(20, 108, 46, 0.10)',
              color: 'success.main',
              borderColor: 'rgba(20, 108, 46, 0.35)',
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
              bgcolor: 'rgba(11, 87, 208, 0.10)',
              transition: 'transform 140ms, background-color 150ms',
              '&:hover': { bgcolor: 'rgba(11, 87, 208, 0.18)' },
              '&:active': { transform: 'scale(0.9)' },
            }}
          >
            <OpenInNewRoundedIcon sx={{ fontSize: 17 }} />
          </Box>
        </Stack>
      </Stack>
      <Box
        component="iframe"
        title="RainViewer live radar map for Tamil Nadu"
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
