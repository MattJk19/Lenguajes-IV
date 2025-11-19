const habitaciones = [
  {
    id: 1,
    nombre: "Habitación Standard",
    precio: 45000,
    img: "https://via.placeholder.com/300x200?text=Standard"
  },
  {
    id: 2,
    nombre: "Habitación Deluxe",
    precio: 75000,
    img: "https://via.placeholder.com/300x200?text=Deluxe"
  },
  {
    id: 3,
    nombre: "Suite Premium",
    precio: 120000,
    img: "https://via.placeholder.com/300x200?text=Suite"
  }
];

export default function Servicios() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Servicios / Habitaciones</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        {habitaciones.map(h => (
          <div key={h.id} style={{ border: "1px solid #ccc", padding: "20px", width: "300px" }}>
            <img src={h.img} style={{ width: "100%" }} />
            <h3>{h.nombre}</h3>
            <p>Precio por noche: ${h.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
