import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Accordion from '../../Accordion/Accordion.jsx';
import ExternalImage from '../../ExternalImage.jsx';
import InfoBox from '../../InfoBox.jsx';
import SectionCard from '../../SectionCard.jsx';

const Forecast = () => {
  const isDesktop = useMediaQuery('(min-width: 900px)');

  return (
    <SectionCard title="Rain 🌧️ Forecast 🔮">
      <InfoBox>
        <Typography variant="body2">
          Use the Windy app for rain forecasts with popular models like ECMWF
          (best for mid-range) and GFS (ideal for short-term). Additional models
          are available on Tropical Tidbits. Rely on Forecast only for
          precaution, real-time Rainfall quantum is only known by using Nowcast
          and wind convergence.
        </Typography>
      </InfoBox>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        }}
      >
        <Accordion expand title="Forecast (ECMWF Model)">
          <Box
            component="iframe"
            title="Windy ECMWF forecast"
            src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=6&overlay=clouds&product=ecmwf&level=surface&lat=11.269&lon=82.561&message=true"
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

        <Accordion expand title="Ensemble Forecast">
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
              alt="Meteologix ensemble forecast"
              maxWidth={320}
            />
            <Typography variant="body2" color="text.secondary">
              Inside the website enter your city and get forecast for
              Temperature, Precipitation etc.
            </Typography>
          </Box>
        </Accordion>

        <Accordion expand={isDesktop} title="Forecast (Tropical Tidbits)">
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
              alt="Tropical Tidbits ECMWF forecast"
              maxWidth={320}
            />
            <Typography variant="body2" color="text.secondary">
              Inside the website move the slider to see the weather conditions
              at each forecast time.
            </Typography>
          </Box>
        </Accordion>
      </Box>
    </SectionCard>
  );
};

export default Forecast;
