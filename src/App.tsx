import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Expertises from './components/Expertises';
import About from './components/About';
import Publications from './components/Publications';
import Recrutement from './components/Recrutement';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ExpertisePage from './pages/ExpertisePage';
import RecrutementPage from './pages/RecrutementPage';
import OffrePage from './pages/OffrePage';
import CandidaturePage from './pages/CandidaturePage';
import PortalApp from './portal/PortalApp';
import SmoothScroll from './components/SmoothScroll';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

function HomePage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Navbar />
      <Hero />
      <Expertises />
      <About />
      <Publications />
      <Recrutement />
      <Contact />
      <Footer />
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/expertises/:slug" element={<ExpertisePage />} />
        <Route path="/recrutement" element={<RecrutementPage />} />
        <Route path="/recrutement/offres/:id" element={<OffrePage />} />
        <Route path="/recrutement/candidature" element={<CandidaturePage />} />
        <Route path="/portal" element={<PortalApp />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <AnimatedRoutes />
      </SmoothScroll>
    </BrowserRouter>
  );
}
