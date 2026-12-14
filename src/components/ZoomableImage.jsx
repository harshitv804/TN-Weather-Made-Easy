import { useState } from 'react';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';

const ZoomableImage = ({
  src,
  alt,
  caption = 'Click the image to view it larger.',
  maxWidth = 520,
  onError,
  sx,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        onClick={() => setOpen(true)}
        onError={onError}
        sx={[
          {
            display: 'block',
            width: '100%',
            maxWidth,
            height: 'auto',
            mx: 'auto',
            borderRadius: '20px',
            bgcolor: '#FFFFFF',
            border: '1.5px solid #AEB3BD',
            cursor: 'zoom-in',
            transition:
              'border-color 160ms, transform 160ms cubic-bezier(0.2, 0, 0, 1), box-shadow 160ms',
            '&:hover': {
              borderColor: 'primary.main',
              transform: 'scale(1.01)',
              boxShadow: '0 12px 26px rgba(11, 87, 208, 0.16)',
            },
          },
          ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
        ]}
      />
      {caption && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', mt: 1 }}
        >
          {caption}
        </Typography>
      )}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth={false}
        slotProps={{
          paper: {
            sx: {
              bgcolor: 'transparent',
              boxShadow: 'none',
              m: { xs: 1, sm: 2 },
            },
          },
        }}
      >
        <Box
          component="img"
          src={src}
          alt={alt}
          onClick={() => setOpen(false)}
          sx={{
            display: 'block',
            maxWidth: '92vw',
            maxHeight: '88vh',
            borderRadius: 2,
            cursor: 'zoom-out',
          }}
        />
      </Dialog>
    </Box>
  );
};

export default ZoomableImage;
