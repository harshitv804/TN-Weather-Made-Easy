import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Accordion from '../../Accordion/Accordion.jsx';
import InfoBox from '../../InfoBox.jsx';
import InfoPoints from '../../InfoPoints.jsx';
import LinkCard from '../../LinkCard.jsx';
import SectionCard from '../../SectionCard.jsx';
import EasterlyEnsemble from './EasterlyEnsemble.jsx';

const TRACKING_LINKS = [
  {
    title: 'Weather Nerds',
    description: 'Tropical cyclone guidance',
    href: 'https://www.weathernerds.org/tc_guidance/',
    logo: '/tropical-tit.png',
    tone: 'primary',
  },
  {
    title: 'Joint Typhoon Warning Center',
    description: 'Typhoon warnings and tracking',
    href: 'https://www.metoc.navy.mil/jtwc/jtwc.html',
    logo: '/jtwc.png',
    tone: 'secondary',
  },
  {
    title: 'Tropical Tidbits wind shear',
    description: 'Global Forecast System wind shear',
    href: 'https://www.tropicaltidbits.com/analysis/models/?model=gfs&region=india&pkg=shear',
    logo: '/jtwc.png',
    tone: 'tertiary',
  },
];

const TropicalCyclone = () => (
  <SectionCard title="Tropical cyclone">
    <InfoBox>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Quick summary
      </Typography>
      <InfoPoints
        columns={2}
        items={[
          'The ECMWF ensemble works best for mid-range forecasts.',
          'The Global Forecast System works best for short-term forecasts.',
          'Colored dots and the path show strike probability and intensification.',
          'High wind shear weakens a low pressure system.',
          'Use nowcasts and wind convergence for real-time updates.',
          'Use forecasts for precaution only.',
        ]}
      />
    </InfoBox>

    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
      }}
    >
      <Accordion expand title="European Centre for Medium-Range Weather Forecasts cyclone ensemble">
        <Stack spacing={1.5}>
          <Typography variant="body2" color="text.secondary">
            Colored dots and the path show strike probability and
            intensification.
          </Typography>
          <EasterlyEnsemble />
        </Stack>
      </Accordion>

      <Accordion expand title="Global Forecast System model forecast">
        <Box
          component="iframe"
          title="Windy cyclone forecast from the Global Forecast System model"
          src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=6&overlay=clouds&product=gfs&level=surface&lat=11.269&lon=82.561&message=true"
          loading="lazy"
          sx={{
            display: 'block',
            width: '100%',
            height: { xs: 300, sm: 360, md: 400 },
            border: '1.5px solid #AEB3BD',
            borderRadius: '20px',
            bgcolor: '#EEF2F9',
          }}
        />
      </Accordion>

      <Accordion
        expand
        title="Cyclone tracking from Weather Nerds and the Joint Typhoon Warning Center"
      >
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
