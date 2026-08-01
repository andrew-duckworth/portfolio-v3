import { Navigate, Route, Routes } from 'react-router-dom';
import { SmoothScroll } from './components/SmoothScroll';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { ForgeCanvas } from './three/ForgeCanvas';
import { Home } from './pages/Home';
import { FitnessCharts } from './pages/FitnessCharts';
import { FitnessLog } from './pages/FitnessLog';

export default function App() {
  return (
    <SmoothScroll>
      <a href="#main-content" className="skip-link mono-label">
        Skip to content
      </a>
      <ForgeCanvas />
      <Nav />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fitness" element={<FitnessCharts />} />
          <Route path="/fitness/log" element={<FitnessLog />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
