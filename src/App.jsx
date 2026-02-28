import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Blogs from './pages/Blogs';
import ContactUs from './pages/ContactUs';
import RedeemCredits from './pages/RedeemCredits';
import EventPoster from './pages/EventPoster';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Events />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="contact" element={<ContactUs />} />
            <Route path="redeem" element={<RedeemCredits />} />
            <Route path="event/:id" element={<EventPoster />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
