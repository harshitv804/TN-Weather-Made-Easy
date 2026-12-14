import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const BLOGGERS = [
  {
    name: 'Chennai Weather',
    img: 'https://pbs.twimg.com/profile_images/1720335108010287104/tnofjhqa_400x400.jpg',
    link: 'https://twitter.com/chennaiweather',
  },
  {
    name: 'TN Weatherman',
    img: 'https://pbs.twimg.com/profile_images/1791767915219349504/bA1EhXeJ_400x400.jpg',
    link: 'https://twitter.com/praddy06',
  },
  {
    name: 'Sel',
    img: 'https://pbs.twimg.com/profile_images/1688795011935252480/0tnRcSlB_400x400.jpg',
    link: 'https://twitter.com/Selwyyyyn',
  },
  {
    name: 'MasRainman',
    img: 'https://pbs.twimg.com/profile_images/1610112612230103040/l4QiGFt__400x400.jpg',
    link: 'https://twitter.com/MasRainman',
  },
  {
    name: 'COMK',
    img: 'https://pbs.twimg.com/profile_images/1559324742280044546/Heim0lcX_400x400.jpg',
    link: 'https://twitter.com/ChennaiRains',
  },
  {
    name: 'Hrishi Jawahar',
    img: 'https://pbs.twimg.com/profile_images/1691787239552897024/55MnsBVI_400x400.jpg',
    link: 'https://twitter.com/jhrishi2',
  },
  {
    name: 'Gokul Tamilselvam',
    img: 'https://pbs.twimg.com/profile_images/1920359262494011392/3SthpPI1_400x400.jpg',
    link: 'https://twitter.com/Gokul46978057',
  },
  {
    name: 'Rainstorm',
    img: 'https://pbs.twimg.com/profile_images/1732087371234246656/Yme1RChm_400x400.jpg',
    link: 'https://twitter.com/RainStorm_TN',
  },
  {
    name: 'Chennai Weatherman',
    img: 'https://pbs.twimg.com/profile_images/1822596250966847488/THE2anmP_400x400.jpg',
    link: 'https://twitter.com/chennaisweather',
  },
  {
    name: 'India Meteorological Department Kerala',
    img: 'https://pbs.twimg.com/profile_images/1862569351825547265/z5fyUo5l_400x400.jpg',
    link: 'https://twitter.com/imd_trivandrum',
  },
  {
    name: 'India Meteorological Department Tamil Nadu',
    img: 'https://pbs.twimg.com/profile_images/1862569351825547265/z5fyUo5l_400x400.jpg',
    link: 'https://twitter.com/ChennaiRmc',
  },
];

const BloggerGrid = () => (
  <Box
    sx={{
      display: 'grid',
      gap: 1.5,
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, 1fr)',
        md: 'repeat(3, 1fr)',
        lg: 'repeat(4, 1fr)',
      },
    }}
  >
    {BLOGGERS.map((blogger) => (
      <Card key={blogger.name} variant="outlined">
        <CardActionArea
          component="a"
          href={blogger.link}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ p: 1.75, height: '100%' }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              component="img"
              src={blogger.img}
              alt={blogger.name}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = '/profile_placeholder.jpg';
              }}
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                objectFit: 'cover',
                flexShrink: 0,
                bgcolor: '#E8EEF9',
                border: '2px solid',
                borderColor: 'rgba(11, 87, 208, 0.5)',
              }}
            />
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography variant="subtitle2" sx={{ overflowWrap: 'anywhere' }}>
                {blogger.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Follow this account on X.
              </Typography>
            </Box>
            <Box
              aria-hidden
              sx={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                bgcolor: 'rgba(11, 87, 208, 0.10)',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
            </Box>
          </Stack>
        </CardActionArea>
      </Card>
    ))}
  </Box>
);

export default BloggerGrid;
