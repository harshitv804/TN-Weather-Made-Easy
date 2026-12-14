import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const TONES = {
  primary: {
    bgcolor: '#123A73',
    borderColor: 'rgba(173, 198, 255, 0.45)',
    iconBg: 'rgba(173, 198, 255, 0.18)',
    iconColor: '#ADC6FF',
  },
  secondary: {
    bgcolor: '#0E415F',
    borderColor: 'rgba(159, 203, 255, 0.45)',
    iconBg: 'rgba(159, 203, 255, 0.18)',
    iconColor: '#9FCBFF',
  },
  tertiary: {
    bgcolor: '#3D2C6B',
    borderColor: 'rgba(208, 188, 255, 0.45)',
    iconBg: 'rgba(208, 188, 255, 0.18)',
    iconColor: '#D0BCFF',
  },
  neutral: {
    bgcolor: '#1D2128',
    borderColor: '#44474F',
    iconBg: 'rgba(227, 226, 230, 0.10)',
    iconColor: '#E3E2E6',
  },
};

const LinkCard = ({ href, title, description, logo, tone = 'neutral' }) => {
  const colors = TONES[tone] ?? TONES.neutral;

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        bgcolor: colors.bgcolor,
        borderColor: colors.borderColor,
        '&:hover': { borderColor: 'primary.main' },
      }}
    >
      <CardActionArea
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        sx={{ p: 1.75, height: '100%' }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          {logo && (
            <Box
              component="img"
              src={logo}
              alt=""
              loading="lazy"
              sx={{
                width: 44,
                height: 44,
                objectFit: 'contain',
                p: '6px',
                borderRadius: '14px',
                bgcolor: '#FFFFFF',
                flexShrink: 0,
                boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.25)',
              }}
            />
          )}
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="subtitle2" noWrap>
              {title}
            </Typography>
            {description && (
              <Typography variant="caption" color="text.secondary" noWrap>
                {description}
              </Typography>
            )}
          </Box>
          <Box
            aria-hidden
            sx={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              bgcolor: colors.iconBg,
              color: colors.iconColor,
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
  );
};

export default LinkCard;
