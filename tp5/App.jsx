import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import Contact from "./pages/Servicios";
import Api from "./pages/Api";



function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
  	<Route path="/" element={<Home />} />
  	<Route path="/servicios" element={<Servicios />} />
  	<Route path="/contacto" element={<Contact />} />
  	<Route path="/api" element={<Api />} />   {/* ← AQUI */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
