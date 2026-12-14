import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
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

  useEffect(() => {
    const intervalId = setInterval(
      () => setRefreshTick((tick) => tick + 1),
      600000,
    );
    return () => clearInterval(intervalId);
  }, []);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        select
        size="small"
        label="IMD Radar Location"
        value={selectedLoc}
        onChange={(event) => setSelectedLoc(event.target.value)}
        sx={{ maxWidth: 360 }}
      >
        {LOCATIONS.map((location) => (
          <MenuItem key={location} value={location}>
            {location}
          </MenuItem>
        ))}
      </TextField>

      <InfoBox>
        <Typography variant="body2" sx={{ mb: 1.5 }}>
          Presented below are the IMD Nowcast radar images, updated with a
          20-minute delay. Each radar display illustrates the coverage area
          within a specific radius, allowing for real-time monitoring of weather
          conditions. Observing the wind flow direction will provide insights
          into the movement of cloud formations and potential weather changes in
          the region.
        </Typography>
        <Typography variant="subtitle2">Rain Clouds</Typography>
        <LegendList items={RAIN_LEGEND} />
        <Typography variant="subtitle2" sx={{ mt: 1.5 }}>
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
          <Accordion
            key={radar.range}
            title={radar.range}
            expand={isDesktop}
          >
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
