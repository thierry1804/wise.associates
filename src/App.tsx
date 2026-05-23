import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertises from './components/Expertises';
import About from './components/About';
import Publications from './components/Publications';
import Recrutement from './components/Recrutement';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ExpertisePage from './pages/ExpertisePage';

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Expertises />
      <About />
      <Publications />
      <Recrutement />
      <Contact />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/expertises/:slug" element={<ExpertisePage />} />
      </Routes>
    </BrowserRouter>
  );
}
