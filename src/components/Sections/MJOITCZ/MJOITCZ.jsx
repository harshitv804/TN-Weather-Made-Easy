import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Accordion from '../../Accordion/Accordion.jsx';
import InfoBox from '../../InfoBox.jsx';
import LegendList from '../../LegendList.jsx';
import SectionCard from '../../SectionCard.jsx';
import ZoomableImage from '../../ZoomableImage.jsx';
import { items, items1, items2 } from './mjoConstants.js';

const MjoItcz = () => (
  <SectionCard title="MJO 🔄 and El Niño ☀️ La Niña 🌧️">
    <InfoBox>
      <Typography variant="body2">
        The Madden-Julian Oscillation (MJO) is like a big, slow-moving wave of
        stormy and calm weather that travels around the Earth near the equator.
        When the MJO is near a region, there&apos;s a higher chance of rain and
        storms; when it moves away, the weather tends to get drier. When the MJO
        wave brings convection to a region, you can expect rainy weather. When
        it brings suppression, expect drier condition.
      </Typography>
    </InfoBox>

    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
      }}
    >
      <Accordion expand title="Forecasted Supression & Convection in MJO">
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Look for the convection to move near/in the Indian Basin.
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
        <Typography variant="body2" color="text.secondary" sx={{ my: 1.5 }}>
          Tamil Nadu favours more rains when MJO comes to Phase 2, 3 and 4 (if
          strong MJO). MJO will be strong when it&apos;s close to the center
          origin in the Image and vice-versa for Weak MJO.
        </Typography>
        <ZoomableImage
          src="https://www.cpc.ncep.noaa.gov/products/precip/CWlink/MJO/ensplume_full.gif"
          alt="MJO ensemble plume forecast"
          maxWidth={640}
        />
      </Accordion>

      <Accordion expand title="El Niño and La Niña Effect">
        <LegendList items={items2} />
        <Typography variant="body2" color="text.secondary" sx={{ my: 1.5 }}>
          El Niño and La Niña are climate patterns that originate in the
          tropical Pacific Ocean and have global impacts on weather, including
          in India. They are part of a cycle called the El Niño–Southern
          Oscillation (ENSO).
        </Typography>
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
