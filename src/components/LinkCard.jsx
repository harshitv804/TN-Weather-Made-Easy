import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const TONES = {
  primary: {
    bgcolor: '#D3E3FD',
    borderColor: 'rgba(11, 87, 208, 0.35)',
    iconBg: 'rgba(11, 87, 208, 0.12)',
    iconColor: '#0B57D0',
  },
  secondary: {
    bgcolor: '#CDE5FF',
    borderColor: 'rgba(0, 99, 155, 0.35)',
    iconBg: 'rgba(0, 99, 155, 0.12)',
    iconColor: '#00639B',
  },
  tertiary: {
    bgcolor: '#EADDFF',
    borderColor: 'rgba(103, 80, 164, 0.35)',
    iconBg: 'rgba(103, 80, 164, 0.12)',
    iconColor: '#6750A4',
  },
  neutral: {
    bgcolor: '#FFFFFF',
    borderColor: '#AEB3BD',
    iconBg: 'rgba(25, 28, 32, 0.06)',
    iconColor: '#191C20',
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
                boxShadow: '0 0 0 1px rgba(25, 28, 32, 0.10)',
              }}
            />
          )}
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="subtitle2" sx={{ overflowWrap: 'anywhere' }}>
              {title}
            </Typography>
            {description && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ overflowWrap: 'anywhere' }}
              >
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
