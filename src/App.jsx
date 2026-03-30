import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import './style.css';

const Home = lazy(() => import('./pages/Home'));
const Contact = lazy(() => import('./pages/Contact'));
const Price = lazy(() => import('./pages/Price'));
const TryFree = lazy(() => import('./pages/TryFree'));
const Enterprise = lazy(() => import('./pages/Enterprise'));
const Features = lazy(() => import('./pages/Features'));
const Resources = lazy(() => import('./pages/Resources'));
const WhyBireena = lazy(() => import('./pages/WhyBireena'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="contact" element={<Contact />} />
            <Route path="price" element={<Price />} />
            <Route path="try-free" element={<TryFree />} />
            <Route path="enterprise" element={<Enterprise />} />
            <Route path="features" element={<Features />} />
            <Route path="resources" element={<Resources />} />
            <Route path="why-bireena" element={<WhyBireena />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
