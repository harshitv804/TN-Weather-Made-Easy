import Alert from '@mui/material/Alert';

const InfoBox = ({ children }) => (
  <Alert
    severity="info"
    variant="filled"
    icon={false}
    sx={{
      bgcolor: '#0842A0',
      color: '#D3E3FD',
      border: '1.5px solid rgba(173, 198, 255, 0.4)',
      '& .MuiAlert-icon': { color: '#ADC6FF' },
      '& .MuiAlert-message': { textAlign: 'justify', width: '100%' },
    }}
  >
    {children}
  </Alert>
);

export default InfoBox;
