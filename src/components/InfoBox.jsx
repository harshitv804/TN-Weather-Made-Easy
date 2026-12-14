import Alert from '@mui/material/Alert';

const InfoBox = ({ children }) => (
  <Alert
    severity="info"
    variant="filled"
    icon={false}
    sx={{
      p: { xs: '10px 12px', sm: '12px 16px' },
      bgcolor: '#D3E3FD',
      color: '#041E49',
      border: '1.5px solid rgba(11, 87, 208, 0.35)',
      '& .MuiAlert-message': { textAlign: 'justify', width: '100%' },
    }}
  >
    {children}
  </Alert>
);

export default InfoBox;
