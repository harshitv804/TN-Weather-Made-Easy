import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const ExternalImage = ({
  href,
  src,
  alt,
  caption = 'Click the image to open it in a new tab.',
  maxWidth = 300,
}) => (
  <Box sx={{ textAlign: 'center' }}>
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        display: 'inline-block',
        p: 1,
        borderRadius: '20px',
        bgcolor: '#F7F9FF',
        border: '1.5px solid #AEB3BD',
        transition:
          'border-color 160ms, transform 160ms cubic-bezier(0.2, 0, 0, 1), box-shadow 160ms',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-2px)',
          boxShadow: '0 12px 26px rgba(11, 87, 208, 0.16)',
        },
        '&:active': { transform: 'scale(0.98)' },
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        sx={{
          display: 'block',
          width: '100%',
          maxWidth,
          height: 'auto',
          borderRadius: '14px',
        }}
      />
    </Box>
    {caption && (
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mt: 1 }}
      >
        {caption}
      </Typography>
    )}
  </Box>
);

export default ExternalImage;
