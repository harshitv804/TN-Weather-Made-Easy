import Alert from '@mui/material/Alert';

const InfoBox = ({ children }) => (
  <Alert
    severity="info"
    variant="filled"
    icon={false}
    sx={{
      bgcolor: '#D3E3FD',
      color: '#041E49',
      border: '1.5px solid rgba(11, 87, 208, 0.35)',
      '& .MuiAlert-icon': { color: '#0B57D0' },
      '& .MuiAlert-message': { textAlign: 'justify', width: '100%' },
    }}
  >
    {children}
  </Alert>
);

export default InfoBox;
