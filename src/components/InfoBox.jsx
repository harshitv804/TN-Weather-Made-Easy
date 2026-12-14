import Alert from '@mui/material/Alert';

const InfoBox = ({ children }) => (
  <Alert
    severity="info"
    variant="outlined"
    icon={false}
    sx={{ '& .MuiAlert-message': { textAlign: 'justify', width: '100%' } }}
  >
    {children}
  </Alert>
);

export default InfoBox;
