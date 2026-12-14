import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Accordion from '../../Accordion/Accordion.jsx';
import InfoBox from '../../InfoBox.jsx';
import InfoPoints from '../../InfoPoints.jsx';
import LegendList from '../../LegendList.jsx';
import SectionCard from '../../SectionCard.jsx';
import ZoomableImage from '../../ZoomableImage.jsx';
import { items, items1, items2 } from './mjoConstants.js';

const MjoItcz = () => (
  <SectionCard title="MJO 🔄 and El Niño ☀️ La Niña 🌧️">
    <InfoBox>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        MJO in short
      </Typography>
      <InfoPoints
        columns={2}
        items={[
          'MJO = slow wave of stormy / calm weather near equator',
          'MJO nearby → more rain & storms',
          'MJO away → drier weather',
          'Convection → rainy; suppression → dry',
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
      <Accordion expand title="Forecasted Supression & Convection in MJO">
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Watch convection move toward the Indian Basin.
        </Typography>
        <LegendList items={items1} />
        <Box sx={{ mt: 2 }}>
          <ZoomableImage
            src="https://www.cpc.ncep.noaa.gov/products/precip/CWlink/MJO/spatial_olrmap_CA_full.gif"
            alt="MJO outgoing longwave radiation forecast"
            maxWidth={640}
          />
        </Box>
      </Accordion>

      <Accordion expand title="Current and Forecasted MJO">
        <LegendList items={items} />
        <Box sx={{ my: 1.5 }}>
          <InfoPoints
            items={[
              'Tamil Nadu rains more in Phase 2, 3 & 4 (strong MJO)',
              'Strong MJO = near center; weak = far from center',
            ]}
          />
        </Box>
        <ZoomableImage
          src="https://www.cpc.ncep.noaa.gov/products/precip/CWlink/MJO/ensplume_full.gif"
          alt="MJO ensemble plume forecast"
          maxWidth={640}
        />
      </Accordion>

      <Accordion expand title="El Niño and La Niña Effect">
        <LegendList items={items2} />
        <Box sx={{ my: 1.5 }}>
          <InfoPoints
            items={[
              'ENSO cycle starts in the tropical Pacific',
              'El Niño / La Niña shift weather worldwide, including India',
            ]}
          />
        </Box>
        <ZoomableImage
          src="https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_update/ssta_c.gif"
          alt="ENSO sea surface temperature anomaly"
          maxWidth={640}
        />
      </Accordion>
    </Box>
  </SectionCard>
);

export default MjoItcz;
