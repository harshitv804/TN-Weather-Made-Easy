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
  <SectionCard title="Madden-Julian Oscillation, El Niño and La Niña">
    <InfoBox>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Madden-Julian Oscillation summary
      </Typography>
      <InfoPoints
        columns={2}
        items={[
          'The Madden-Julian Oscillation is a slow-moving wave of stormy and calm weather near the equator.',
          'When the MJO is nearby, rain and storms become more likely.',
          'When the MJO moves away, the weather tends to get drier.',
          'Convection brings rain, and suppression brings dry weather.',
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
      <Accordion expand title="Forecast suppression and convection in the Madden-Julian Oscillation">
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Watch convection move toward the Indian Ocean basin.
        </Typography>
        <LegendList items={items1} />
        <Box sx={{ mt: 2 }}>
          <ZoomableImage
            src="https://www.cpc.ncep.noaa.gov/products/precip/CWlink/MJO/spatial_olrmap_CA_full.gif"
            alt="Madden-Julian Oscillation outgoing longwave radiation forecast map"
            maxWidth={640}
          />
        </Box>
      </Accordion>

      <Accordion expand title="Current and forecasted Madden-Julian Oscillation">
        <LegendList items={items} />
        <Box sx={{ my: 1.5 }}>
          <InfoPoints
            items={[
              'Tamil Nadu gets more rain in phases 2, 3 and 4 when the Madden-Julian Oscillation is strong.',
              'A strong Madden-Julian Oscillation sits near the center of the image, and a weak one sits farther away.',
            ]}
          />
        </Box>
        <ZoomableImage
          src="https://www.cpc.ncep.noaa.gov/products/precip/CWlink/MJO/ensplume_full.gif"
          alt="Madden-Julian Oscillation ensemble plume forecast graph"
          maxWidth={640}
        />
      </Accordion>

      <Accordion expand title="El Niño and La Niña effect">
        <LegendList items={items2} />
        <Box sx={{ my: 1.5 }}>
          <InfoPoints
            items={[
              'The El Niño-Southern Oscillation cycle starts in the tropical Pacific Ocean.',
              'El Niño and La Niña affect weather worldwide, including India.',
            ]}
          />
        </Box>
        <ZoomableImage
          src="https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_update/ssta_c.gif"
          alt="El Niño-Southern Oscillation sea surface temperature anomaly map"
          maxWidth={640}
        />
      </Accordion>
    </Box>
  </SectionCard>
);

export default MjoItcz;
