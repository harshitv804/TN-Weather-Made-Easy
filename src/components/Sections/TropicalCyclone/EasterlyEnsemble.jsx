import { useMemo, useState } from 'react';
import Typography from '@mui/material/Typography';
import ZoomableImage from '../../ZoomableImage.jsx';

const TIMES = ['18', '12', '06', '00'];
const MAX_DAYS_BACK = 5;

const toApiDate = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date
    .toLocaleDateString('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    .replaceAll('-', '');
};

const EasterlyEnsemble = () => {
  const [daysAgo, setDaysAgo] = useState(0);
  const [timeIndex, setTimeIndex] = useState(0);

  const urls = useMemo(
    () =>
      TIMES.map(
        (time) =>
          `https://www.easterlywave.com/media/typhoon/ensemble/${toApiDate(daysAgo)}${time}/nio.png`,
      ),
    [daysAgo],
  );

  const exhausted = daysAgo > MAX_DAYS_BACK;
  const src = urls[timeIndex];

  const handleError = () => {
    if (timeIndex < urls.length - 1) {
      setTimeIndex((index) => index + 1);
      return;
    }
    if (daysAgo < MAX_DAYS_BACK) {
      setDaysAgo((days) => days + 1);
      setTimeIndex(0);
      return;
    }
    setDaysAgo(MAX_DAYS_BACK + 1);
  };

  if (exhausted) {
    return (
      <Typography variant="body2" color="error" align="center">
        All images failed to load. Try again later.
      </Typography>
    );
  }

  return (
    <ZoomableImage
      key={src}
      src={src}
      alt="Easterly Wave North Indian Ocean typhoon ensemble"
      maxWidth={640}
      onError={handleError}
    />
  );
};

export default EasterlyEnsemble;
