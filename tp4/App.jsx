import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import Contact from "./pages/Servicios";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
  	<Route path="/" element={<Home />} />
  	<Route path="/servicios" element={<Servicios />} />
  	<Route path="/contacto" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
