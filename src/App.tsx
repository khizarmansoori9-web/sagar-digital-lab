import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import ServiceDetail from '@/pages/ServiceDetail';
import Notifications from '@/pages/Notifications';
import Examinations from '@/pages/Examinations';
import Documents from '@/pages/Documents';
import Contact from '@/pages/Contact';
import Admin from '@/pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/cat/:cat" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/examinations" element={<Examinations />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
