import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "20px", background: "#eee" }}>
      <Link to="/contacto">Contacto</Link>
    </nav>
  );
}
