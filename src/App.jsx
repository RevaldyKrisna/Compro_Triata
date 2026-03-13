import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/navbar"
import Footer from "./components/footer"
import ScrollToTop from "./components/ScrollToTop"
import BackToTop from "./components/BackToTop";

import Home from "./pages/home"
import Services from "./pages/services"
import Management from "./pages/management"
import Cleaning from "./pages/cleaning"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/management" element={<Management />} />
        <Route path="/cleaning" element={<Cleaning />} />
      </Routes>

      <BackToTop />
      <Footer />
    </BrowserRouter>
  )
}
export default App
