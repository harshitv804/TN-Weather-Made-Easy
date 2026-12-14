import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Nowcast from './components/Sections/Nowcast/Nowcast.jsx';
import WeatherBloggers from './components/Sections/WeatherBloggers/WeatherBloggers.jsx';
import WindandHumidity from './components/Sections/WindAndHumidity/WindandHumidity.jsx';
import Forecast from './components/Sections/Forecast/Forecast.jsx';
import TropicalCyclone from './components/Sections/TropicalCyclone/TropicalCyclone.jsx';
import MjoItcz from './components/Sections/MJOITCZ/MJOITCZ.jsx';

function App() {
  return (
    <>
      <Header />
      <Container component="main" maxWidth="lg" sx={{ py: { xs: 2, md: 3 } }}>
        <Stack spacing={{ xs: 2, md: 3 }}>
          <Nowcast />
          <WindandHumidity />
          <WeatherBloggers />
          <Forecast />
          <TropicalCyclone />
          <MjoItcz />
        </Stack>
      </Container>
      <Footer />
    </>
  );
}

export default App;
