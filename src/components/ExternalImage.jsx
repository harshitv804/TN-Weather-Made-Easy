import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const ExternalImage = ({
  href,
  src,
  alt,
  caption = 'Click the image to open',
  maxWidth = 300,
}) => (
  <Box sx={{ textAlign: 'center' }}>
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ display: 'inline-block' }}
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
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          transition: 'border-color 120ms',
          '&:hover': { borderColor: 'primary.main' },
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
