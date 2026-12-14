import InfoBox from '../../InfoBox.jsx';
import SectionCard from '../../SectionCard.jsx';
import Typography from '@mui/material/Typography';
import BloggerGrid from './BloggerGrid.jsx';

const WeatherBloggers = () => (
  <SectionCard title="Trusted ✅ Weather Bloggers">
    <InfoBox>
      <Typography variant="body2">
        Here are some popular and trusted weather bloggers you can follow for
        reliable forecasts and nowcasts. Find them on Facebook and X.
      </Typography>
    </InfoBox>
    <BloggerGrid />
  </SectionCard>
);

export default WeatherBloggers;
