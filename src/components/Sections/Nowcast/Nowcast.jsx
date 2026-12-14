import SectionCard from '../../SectionCard.jsx';
import ImdRadar from './ImdRadar.jsx';
import ThirdPartyRadar from './ThirdPartyRadar.jsx';

const Nowcast = () => (
  <SectionCard title="Real-time nowcast">
    <ImdRadar />
    <ThirdPartyRadar />
  </SectionCard>
);

export default Nowcast;
