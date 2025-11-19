export default function Contact() {
  return (
    <div style={{ display: "flex", padding: "30px", gap: "30px" }}>
      
      {/* FORMULARIO */}
      <form style={{ display: "flex", flexDirection: "column", width: "300px", gap: "10px" }}>
        <h2>Contacto</h2>
        <input type="text" placeholder="Nombre" required />
        <input type="email" placeholder="Correo" required />
        <textarea placeholder="Mensaje" rows="5"></textarea>
        <button type="submit">Enviar</button>
      </form>

      {/* MAPA EMBEBIDO */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.690720342086!2d-65.403...etc"
        width="400"
        height="300"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>

    </div>
  );
}
