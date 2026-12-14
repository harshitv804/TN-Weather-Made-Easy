import Alert from '@mui/material/Alert';

const InfoBox = ({ children }) => (
  <Alert
    severity="info"
    variant="filled"
    sx={{
      bgcolor: '#D3E3FD',
      color: '#041E49',
      '& .MuiAlert-icon': { color: '#041E49' },
      '& .MuiAlert-message': { textAlign: 'justify', width: '100%' },
    }}
  >
    {children}
  </Alert>
);

export default InfoBox;
