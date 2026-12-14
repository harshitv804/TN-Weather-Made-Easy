import { useEffect, useState } from 'react';
import RadarRoundedIcon from '@mui/icons-material/RadarRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Accordion from '../../Accordion/Accordion.jsx';
import InfoBox from '../../InfoBox.jsx';
import LegendList from '../../LegendList.jsx';
import ZoomableImage from '../../ZoomableImage.jsx';

const RAIN_LEGEND = [
  { color: 'blue', title: 'Blue', description: 'Light-Moderate precipitation.' },
  { color: 'orange', title: 'Orange', description: 'Moderate-Heavy precipitation.' },
  { color: 'red', title: 'Red', description: 'Heavy-Very Heavy precipitation.' },
];

const WIND_LEGEND = [
  { color: 'blue', title: 'Blue', description: 'Wind moving toward the radar.' },
  { color: 'orange', title: 'Orange', description: 'Wind moving away from the radar.' },
];

const RADAR_URLS = {
  Chennai: [
    { url: 'https://mausam.imd.gov.in/Radar/sri_cni.gif', range: '120Km Range (Intensity)' },
    { url: 'https://mausam.imd.gov.in/Radar/ppi_cni.gif', range: '150Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_cni.gif', range: '500Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_cni.gif', range: 'Wind Direction' },
  ],
  Karaikal: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_kkl.gif', range: '150Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_kkl.gif', range: '250Km Range (Intensity)' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_kkl.gif', range: '500Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_kkl.gif', range: 'Wind Direction' },
  ],
  Sriharikota: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_shr.gif', range: '250Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_shr.gif', range: '200Km Range (Intensity)' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_shr.gif', range: '500Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_shr.gif', range: 'Wind Direction' },
  ],
  Kochi: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_koc.gif', range: '200Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_koc.gif', range: '160Km Range (Intensity)' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_koc.gif', range: '500Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_koc.gif', range: 'Wind Direction' },
  ],
  Thiruvananthapuram: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_tvm.gif', range: '240Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_tvm.gif', range: '124Km Range (Intensity)' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_tvm.gif', range: '365Km Range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_tvm.gif', range: 'Wind Direction' },
  ],
};

const LOCATIONS = Object.keys(RADAR_URLS);

const ImdRadar = () => {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [selectedLoc, setSelectedLoc] = useState('Chennai');
  const [refreshTick, setRefreshTick] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(
      () => setRefreshTick((tick) => tick + 1),
      600000,
    );
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!refreshing) return undefined;
    const timeoutId = setTimeout(() => setRefreshing(false), 700);
    return () => clearTimeout(timeoutId);
  }, [refreshing]);

  const handleRefresh = () => {
    setRefreshTick((tick) => tick + 1);
    setRefreshing(true);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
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
            IMD Radar
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Chip
            size="small"
            label="Auto · 10 min"
            sx={{
              bgcolor: 'rgba(109, 213, 140, 0.10)',
              color: 'success.main',
              borderColor: 'rgba(109, 213, 140, 0.35)',
            }}
          />
          <Button
            size="small"
            variant="outlined"
            onClick={handleRefresh}
            startIcon={
              <RefreshRoundedIcon
                sx={{
                  fontSize: 17,
                  ...(refreshing && { animation: 'spin 700ms linear infinite' }),
                }}
              />
            }
            sx={{
              borderColor: 'rgba(173, 198, 255, 0.45)',
              color: 'primary.main',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'rgba(173, 198, 255, 0.08)',
              },
            }}
          >
            Refresh
          </Button>
        </Stack>
      </Stack>

      <ToggleButtonGroup
        value={selectedLoc}
        exclusive
        onChange={(event, value) => value && setSelectedLoc(value)}
        aria-label="IMD radar location"
      >
        {LOCATIONS.map((location) => (
          <ToggleButton key={location} value={location} aria-label={location}>
            {location}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <InfoBox>
        <Typography variant="body2" sx={{ mb: 1.5 }}>
          Presented below are the IMD Nowcast radar images, updated with a
          20-minute delay. Each radar display illustrates the coverage area
          within a specific radius, allowing for real-time monitoring of weather
          conditions. Observing the wind flow direction will provide insights
          into the movement of cloud formations and potential weather changes in
          the region.
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 0.75 }}>
          Rain Clouds
        </Typography>
        <LegendList items={RAIN_LEGEND} />
        <Typography variant="subtitle2" sx={{ mt: 1.5, mb: 0.75 }}>
          Wind Direction
        </Typography>
        <Typography variant="body2" sx={{ my: 1 }}>
          The Wind direction maps shows the wind movement inside rain-bearing
          clouds (helps identify cyclones, wind shear, and turbulence). it shows
          wind speed and direction relative to the radar.
        </Typography>
        <LegendList items={WIND_LEGEND} />
      </InfoBox>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        }}
      >
        {RADAR_URLS[selectedLoc].map((radar) => (
          <Accordion key={radar.range} title={radar.range} expand={isDesktop}>
            <ZoomableImage
              key={`${selectedLoc}-${refreshTick}-${radar.range}`}
              src={radar.url}
              alt={`${selectedLoc} ${radar.range} radar`}
              maxWidth={520}
            />
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};

export default ImdRadar;
