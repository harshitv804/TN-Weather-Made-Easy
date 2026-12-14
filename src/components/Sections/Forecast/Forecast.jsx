import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Accordion from '../../Accordion/Accordion.jsx';
import ExternalImage from '../../ExternalImage.jsx';
import InfoBox from '../../InfoBox.jsx';
import InfoPoints from '../../InfoPoints.jsx';
import SectionCard from '../../SectionCard.jsx';

const Forecast = () => {
  const isDesktop = useMediaQuery('(min-width: 900px)');

  return (
    <SectionCard title="Rain forecast">
      <InfoBox>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Quick summary
        </Typography>
        <InfoPoints
          columns={2}
          items={[
            'The European Centre for Medium-Range Weather Forecasts model works best for mid-range forecasts.',
            'The Global Forecast System model works best for short-term forecasts.',
            'Tropical Tidbits has more forecast models.',
            'Use forecasts for precaution and nowcasts for real-time rain.',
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
        <Accordion expand title="European Centre for Medium-Range Weather Forecasts model forecast">
          <Box
            component="iframe"
            title="Windy forecast from the European Centre for Medium-Range Weather Forecasts model"
            src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=6&overlay=clouds&product=ecmwf&level=surface&lat=11.269&lon=82.561&message=true"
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

        <Accordion expand title="Ensemble forecast">
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <ExternalImage
              href="https://meteologix.com/in/forecast/ensemble"
              src="/mx-logo.png"
              alt="Meteologix ensemble forecast logo"
              maxWidth={320}
            />
            <Typography variant="body2" color="text.secondary">
              Pick your city to see the temperature and rain forecast.
            </Typography>
          </Box>
        </Accordion>

        <Accordion expand={isDesktop} title="Tropical Tidbits forecast">
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <ExternalImage
              href="https://www.tropicaltidbits.com/analysis/models/?model=ecmwf&region=india&pkg=mslp_pcpn"
              src="/tropical-tit.png"
              alt="Tropical Tidbits European Centre for Medium-Range Weather Forecasts model map"
              maxWidth={320}
            />
            <Typography variant="body2" color="text.secondary">
              Move the slider to step through forecast times.
            </Typography>
          </Box>
        </Accordion>
      </Box>
    </SectionCard>
  );
};

export default Forecast;
