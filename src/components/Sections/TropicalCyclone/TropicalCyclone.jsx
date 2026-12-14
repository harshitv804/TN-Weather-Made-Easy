import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Accordion from '../../Accordion/Accordion.jsx';
import InfoBox from '../../InfoBox.jsx';
import LinkCard from '../../LinkCard.jsx';
import SectionCard from '../../SectionCard.jsx';
import EasterlyEnsemble from './EasterlyEnsemble.jsx';

const TRACKING_LINKS = [
  {
    title: 'Weather Nerds',
    description: 'TC guidance',
    href: 'https://www.weathernerds.org/tc_guidance/',
    logo: '/tropical-tit.png',
  },
  {
    title: 'JTWC',
    description: 'Joint Typhoon Warning Center',
    href: 'https://www.metoc.navy.mil/jtwc/jtwc.html',
    logo: '/jtwc.png',
  },
  {
    title: 'Wind Shear (Tropical Tidbits)',
    description: 'GFS wind shear',
    href: 'https://www.tropicaltidbits.com/analysis/models/?model=gfs&region=india&pkg=shear',
    logo: '/jtwc.png',
  },
];

const TropicalCyclone = () => (
  <SectionCard title="Tropical Cyclone 🌀">
    <InfoBox>
      <Typography variant="body2">
        Use the Windy app for Cyclone forecasts with popular models like ECMWF
        Ensemble (best for mid-range) and GFS (ideal for short-term). For
        optimal accuracy, rely on Forecast for precaution and Nowcast with wind
        convergence for real-time updates. Wind shear is when the wind is
        blowing one way down low, but a different way up high. If the wind shear
        is high it will affect the Low Pressure from intensifying. The dots with
        path in the ECMWF Ensemble shows the probability of LowPressure/Cyclone
        striking and its intensification.
      </Typography>
    </InfoBox>

    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
      }}
    >
      <Accordion expand title="ECMWF (Cyclone Ensemble)">
        <Stack spacing={1.5}>
          <Typography variant="body2" color="text.secondary">
            The coloured dots with path in the ECMWF Ensemble shows the
            probability of LowPressure/Cyclone striking and its intensification.
          </Typography>
          <EasterlyEnsemble />
        </Stack>
      </Accordion>

      <Accordion expand title="Forecast (GFS Model)">
        <Box
          component="iframe"
          title="Windy GFS cyclone forecast"
          src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=6&overlay=clouds&product=gfs&level=surface&lat=11.269&lon=82.561&message=true"
          loading="lazy"
          sx={{
            display: 'block',
            width: '100%',
            height: { xs: 300, sm: 360, md: 400 },
            border: '1.5px solid #44474F',
            borderRadius: '20px',
            bgcolor: '#272B33',
          }}
        />
      </Accordion>

      <Accordion expand title="Cyclone Tracking (Weather Nerds, JTWC)">
        <Stack spacing={1.5}>
          {TRACKING_LINKS.map((link) => (
            <LinkCard key={link.title} {...link} />
          ))}
        </Stack>
      </Accordion>
    </Box>
  </SectionCard>
);

export default TropicalCyclone;
