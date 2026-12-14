import SectionCard from '../../SectionCard.jsx';
import ImdRadar from './ImdRadar.jsx';
import ThirdPartyRadar from './ThirdPartyRadar.jsx';

const Nowcast = () => (
  <SectionCard title="Nowcast (Real-Time 🕒)">
    <ImdRadar />
    <ThirdPartyRadar />
  </SectionCard>
);

export default Nowcast;
