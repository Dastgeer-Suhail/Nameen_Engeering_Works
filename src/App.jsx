import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Contact from './pages/Contact'
import HeadRefacerDetail from './pages/products/HeadRefacerDetail'
import HydraulicPressDetail from './pages/products/HydraulicPressDetail'
import HydraulicHoningDetail from './pages/products/HydraulicHoningDetail'
import CrankshaftGrindingDetail from './pages/products/CrankshaftGrindingDetail'
import RodBoringDetail from './pages/products/RodBoringDetail'
import CylinderBoringDetail from './pages/products/CylinderBoringDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-wrapper">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/products/head-refacer" element={<HeadRefacerDetail />} />
            <Route path="/products/hydraulic-press" element={<HydraulicPressDetail />} />
            <Route path="/products/hydraulic-honing" element={<HydraulicHoningDetail />} />
            <Route path="/products/crankshaft-grinding" element={<CrankshaftGrindingDetail />} />
            <Route path="/products/rod-boring" element={<RodBoringDetail />} />
            <Route path="/products/cylinder-boring" element={<CylinderBoringDetail />} />
            <Route path="*"element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </Router>
  )
}

export default App
