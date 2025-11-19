import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "20px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "20px" }}>Inicio</Link>
      <Link to="/servicios" style={{ marginRight: "20px" }}>Servicios</Link>
      <Link to="/contacto" style={{ marginRight: "20px" }}>Contacto</Link>
      <Link to="/api">API</Link>
    </nav>
  );
}
