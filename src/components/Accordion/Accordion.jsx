import MuiAccordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Typography from '@mui/material/Typography';

const Accordion = ({ title, children, expand = false, sx }) => (
  <MuiAccordion
    defaultExpanded={expand}
    slotProps={{
      transition: {
        timeout: { enter: 320, exit: 220 },
        easing: {
          enter: 'cubic-bezier(0.2, 0, 0, 1)',
          exit: 'cubic-bezier(0.4, 0, 1, 1)',
        },
      },
    }}
    sx={[
      { alignSelf: 'flex-start' },
      ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
    ]}
  >
    <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />}>
      <Typography variant="subtitle1" component="h3">
        {title}
      </Typography>
    </AccordionSummary>
    <AccordionDetails>{children}</AccordionDetails>
  </MuiAccordion>
);

export default Accordion;
