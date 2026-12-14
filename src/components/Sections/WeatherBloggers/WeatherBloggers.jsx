import InfoBox from '../../InfoBox.jsx';
import InfoPoints from '../../InfoPoints.jsx';
import SectionCard from '../../SectionCard.jsx';
import Typography from '@mui/material/Typography';
import BloggerGrid from './BloggerGrid.jsx';

const WeatherBloggers = () => (
  <SectionCard title="Trusted weather bloggers">
    <InfoBox>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Quick summary
      </Typography>
      <InfoPoints
        columns={2}
        items={[
          'These forecasters cover Tamil Nadu weather.',
          'Follow them on X for live updates.',
        ]}
      />
    </InfoBox>
    <BloggerGrid />
  </SectionCard>
);

export default WeatherBloggers;
