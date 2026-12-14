import { useEffect, useRef, useState } from 'react';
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
import InfoPoints from '../../InfoPoints.jsx';
import LegendList from '../../LegendList.jsx';
import ZoomableImage from '../../ZoomableImage.jsx';

const RAIN_LEGEND = [
  { color: 'blue', title: 'Blue', description: 'Light to moderate rain.' },
  { color: 'orange', title: 'Orange', description: 'Moderate to heavy rain.' },
  { color: 'red', title: 'Red', description: 'Heavy to very heavy rain.' },
];

const WIND_LEGEND = [
  { color: 'blue', title: 'Blue', description: 'Wind moving toward the radar.' },
  { color: 'orange', title: 'Orange', description: 'Wind moving away from the radar.' },
];

const RADAR_URLS = {
  Chennai: [
    { url: 'https://mausam.imd.gov.in/Radar/sri_cni.gif', range: '120 km intensity range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppi_cni.gif', range: '150 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_cni.gif', range: '500 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_cni.gif', range: 'Wind direction' },
  ],
  Karaikal: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_kkl.gif', range: '150 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_kkl.gif', range: '250 km intensity range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_kkl.gif', range: '500 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_kkl.gif', range: 'Wind direction' },
  ],
  Sriharikota: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_shr.gif', range: '250 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_shr.gif', range: '200 km intensity range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_shr.gif', range: '500 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_shr.gif', range: 'Wind direction' },
  ],
  Kochi: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_koc.gif', range: '200 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_koc.gif', range: '160 km intensity range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_koc.gif', range: '500 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_koc.gif', range: 'Wind direction' },
  ],
  Thiruvananthapuram: [
    { url: 'https://mausam.imd.gov.in/Radar/ppi_tvm.gif', range: '240 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/sri_tvm.gif', range: '124 km intensity range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppz_tvm.gif', range: '365 km range' },
    { url: 'https://mausam.imd.gov.in/Radar/ppv_tvm.gif', range: 'Wind direction' },
  ],
};

const LOCATIONS = Object.keys(RADAR_URLS);

const ImdRadar = () => {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [selectedLoc, setSelectedLoc] = useState('Chennai');
  const [visited, setVisited] = useState(['Chennai']);
  const [versions, setVersions] = useState({ Chennai: 0 });
  const [refreshing, setRefreshing] = useState(false);
  const selectedLocRef = useRef(selectedLoc);

  useEffect(() => {
    selectedLocRef.current = selectedLoc;
  }, [selectedLoc]);

  const refreshLocation = (location) => {
    setVersions((current) => ({
      ...current,
      [location]: (current[location] ?? 0) + 1,
    }));
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      refreshLocation(selectedLocRef.current);
    }, 600000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!refreshing) return undefined;
    const timeoutId = setTimeout(() => setRefreshing(false), 700);
    return () => clearTimeout(timeoutId);
  }, [refreshing]);

  const handleSelectLocation = (location) => {
    if (!location) return;
    setSelectedLoc(location);
    setVisited((current) =>
      current.includes(location) ? current : [...current, location],
    );
  };

  const handleRefresh = () => {
    refreshLocation(selectedLoc);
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
            IMD radar
          </Typography>
        </Stack>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 1 }}
        >
          <Chip
            size="small"
            label="Auto refresh every 10 minutes"
            sx={{
              bgcolor: 'rgba(20, 108, 46, 0.10)',
              color: 'success.main',
              borderColor: 'rgba(20, 108, 46, 0.35)',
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
              borderColor: 'rgba(11, 87, 208, 0.45)',
              color: 'primary.main',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'rgba(11, 87, 208, 0.08)',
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
        onChange={(event, value) => handleSelectLocation(value)}
        aria-label="India Meteorological Department radar location"
      >
        {LOCATIONS.map((location) => (
          <ToggleButton key={location} value={location} aria-label={location}>
            {location}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <InfoBox>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          How to read these maps
        </Typography>
        <InfoPoints
          items={[
            'The India Meteorological Department updates these radar images every 20 minutes.',
            'Each radar shows the area it covers.',
            'Wind direction shows how clouds move.',
          ]}
        />
        <Typography variant="subtitle2" sx={{ mt: 1.5, mb: 0.75 }}>
          Rain clouds
        </Typography>
        <LegendList items={RAIN_LEGEND} />
        <Typography variant="subtitle2" sx={{ mt: 1.5, mb: 0.75 }}>
          Wind direction
        </Typography>
        <LegendList items={WIND_LEGEND} />
      </InfoBox>

      {visited.map((location) => (
        <Box
          key={location}
          aria-hidden={location !== selectedLoc}
          sx={{
            display: location === selectedLoc ? 'grid' : 'none',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          }}
        >
          {RADAR_URLS[location].map((radar) => (
            <Accordion
              key={`${location}-${radar.range}`}
              title={radar.range}
              expand={isDesktop}
            >
              <ZoomableImage
                key={`${location}-${versions[location] ?? 0}-${radar.range}`}
                src={radar.url}
                alt={`${location} radar showing the ${radar.range}`}
                maxWidth={520}
              />
            </Accordion>
          ))}
        </Box>
      ))}
    </Box>
  );
};

export default ImdRadar;
