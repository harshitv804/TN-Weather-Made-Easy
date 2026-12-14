import MuiAccordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Typography from '@mui/material/Typography';

const Accordion = ({ title, children, expand = false, sx }) => (
  <MuiAccordion
    defaultExpanded={expand}
    sx={[
      { display: 'flex', flexDirection: 'column', height: '100%' },
      ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
    ]}
  >
    <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
      <Typography variant="subtitle1" component="h3">
        {title}
      </Typography>
    </AccordionSummary>
    <AccordionDetails sx={{ flexGrow: 1 }}>{children}</AccordionDetails>
  </MuiAccordion>
);

export default Accordion;
