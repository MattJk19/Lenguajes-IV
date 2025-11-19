export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Bienvenido al Hotel</h1>
      <p>
        Este es el sitio principal del TP. Puede navegar por el menú para ver los
        servicios disponibles, ponerse en contacto o subir una imagen.
      </p>

      <div style={{
        marginTop: "30px",
        padding: "20px",
        background: "#f5f5f5",
        borderRadius: "8px",
        maxWidth: "600px"
      }}>
        <h2>Secciones</h2>
        <ul>
          <li>Inicio</li>
          <li>Servicios (habitaciones)</li>
          <li>Contacto (formulario + mapa)</li>
        </ul>
      </div>
    </div>
  );
}
