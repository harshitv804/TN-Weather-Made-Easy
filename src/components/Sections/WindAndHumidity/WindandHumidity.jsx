import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Accordion from '../../Accordion/Accordion.jsx';
import ExternalImage from '../../ExternalImage.jsx';
import InfoBox from '../../InfoBox.jsx';
import InfoPoints from '../../InfoPoints.jsx';
import LegendList from '../../LegendList.jsx';
import SectionCard from '../../SectionCard.jsx';

const DRY_WET_LEGEND = [
  { color: 'brown', title: 'Brown', description: 'Dry air means less rain.' },
  { color: 'cyan', title: 'Cyan', description: 'Wet air means more rain.' },
];

const MapFrame = ({ title, src }) => (
  <Box
    component="iframe"
    title={title}
    src={src}
    loading="lazy"
    allowFullScreen
    sx={{
      display: 'block',
      width: '100%',
      height: { xs: 300, sm: 360, md: 400 },
      border: '1.5px solid #AEB3BD',
      borderRadius: '20px',
      bgcolor: '#EEF2F9',
    }}
  />
);

const WindandHumidity = () => (
  <SectionCard title="Wind and dry air">
    <InfoBox>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        How to read these maps
      </Typography>
      <InfoPoints
        columns={2}
        items={[
          'Check for thunderstorms near your area first.',
          'Use low and low-mid level winds to track cloud movement.',
          'A convergence zone raises the chance of thunderstorms.',
          'Wet winds bring clouds, and dry winds reduce rain chances.',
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
      <Accordion expand title="Low level winds at 1.5 km altitude">
        <MapFrame
          title="Low level winds at 850 hectopascals"
          src="https://earth.nullschool.net/#current/wind/isobaric/850hPa/overlay=relative_humidity/orthographic=-280.05,10.86,3908"
        />
      </Accordion>
      <Accordion expand title="Low-mid level winds at 3 km altitude">
        <MapFrame
          title="Low-mid level winds at 700 hectopascals"
          src="https://earth.nullschool.net/#current/wind/isobaric/700hPa/overlay=relative_humidity/orthographic=-280.05,10.86,3908"
        />
      </Accordion>
      <Accordion expand title="Mid level winds at 5.5 to 6 km altitude">
        <MapFrame
          title="Mid level winds at 500 hectopascals"
          src="https://earth.nullschool.net/#current/wind/isobaric/500hPa/overlay=relative_humidity/orthographic=-280.05,10.86,3908"
        />
      </Accordion>
    </Box>

    <Accordion expand={false} title="Dry air from Tropical Tidbits">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <ExternalImage
          href="https://www.tropicaltidbits.com/analysis/models/?model=gfs&region=india&pkg=midRH"
          src="/tropical-tit.png"
          alt="Tropical Tidbits mid-level relative humidity map"
          maxWidth={320}
        />
        <Box sx={{ width: '100%' }}>
          <LegendList items={DRY_WET_LEGEND} />
        </Box>
      </Box>
    </Accordion>
  </SectionCard>
);

export default WindandHumidity;
