import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../styles/evaluacion.css";

export default function EvaluacionViaje() {
  const [calificacion, setCalificacion] = useState(0);

  const URL_API = "https://sturdy-waffle-7g9rv6vgq5g2r7xg-8000.app.github.dev/evaluacion";

  const mapCalificacion = (valor) => {
    const notas = { "4": "Excelente", "3": "Bueno", "2": "Regular", "1": "Malo" };
    return notas[valor] || null;
  };

  // Toggle secciones
  const toggleSeccion = (e) => {
    const cuerpo = e.currentTarget.nextElementSibling;
    cuerpo.classList.toggle("abierto");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const nombre = formData.get("nombre")?.trim();
    const fecha = formData.get("fecha")?.trim();

    if (!nombre) return Swal.fire("Atención", "Ingresa tu nombre", "warning");
    if (!fecha) return Swal.fire("Atención", "Ingresa la fecha", "warning");
    if (!calificacion) return Swal.fire("Atención", "Selecciona calificación", "warning");

    const restaurantes = [];
    for (let i = 1; i <= 4; i++) {
      const nombre = formData.get(`rest-nombre-${i}`);
      const ubi = formData.get(`rest-ubicacion-${i}`);
      const cal = formData.get(`rest-calif-${i}`);

      if (nombre || ubi || cal) {
        restaurantes.push({
          restaurante_name: nombre || "N/A",
          restaurante_ubicacion: ubi || "N/A",
          restaurante_calificacion: mapCalificacion(cal) || "No evaluado",
        });
      }
    }

    const data = {
      nombre,
      email: formData.get("email"),
      fecha,
      calificacion,

      comentarioHotelTransfer: formData.get("comentarioHotelTransfer"),
      comentarioHotel: formData.get("comentarioHotel"),
      comentarioRestaurante: formData.get("comentarioRestaurante"),
      comentariosToursGuia: formData.get("comentarioToursGuia"),
      comentario: formData.get("comentarios"),

      hotelTransfer: [
        { name: "Lima", cal: mapCalificacion(formData.get("transfer-lima")) },
        { name: "Cusco", cal: mapCalificacion(formData.get("transfer-cusco")) },
        { name: "Valle Sagrado", cal: mapCalificacion(formData.get("transfer-valle")) },
        { name: "Machu Picchu Tren", cal: mapCalificacion(formData.get("transfer-arequipa")) },
      ].filter(i => i.cal),

      tours: [
        { name: "Lima", cal: mapCalificacion(formData.get("guia-lima")) },
        { name: "Cusco", cal: mapCalificacion(formData.get("guia-ciudad-cusco")) },
        { name: "Pisac", cal: mapCalificacion(formData.get("guia-pisac")) },
        { name: "Machu Picchu", cal: mapCalificacion(formData.get("guia-machu-picchu")) },
      ].filter(i => i.cal),

      hoteles: [
        { ubicacion: "Lima", nombre: formData.get("hotel-lima"), cal: mapCalificacion(formData.get("hotel-lima-calificacion")) },
        { ubicacion: "Cusco", nombre: formData.get("hotel-cusco"), cal: mapCalificacion(formData.get("hotel-cusco-calificacion")) },
        { ubicacion: "Machu Picchu", nombre: formData.get("hotel-machu-picchu"), cal: mapCalificacion(formData.get("hotel-machu-picchu-calificacion")) },
      ].filter(i => i.cal),

      restaurantes,
    };

    try {
      const res = await fetch(URL_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        Swal.fire("Éxito", "Enviado correctamente", "success");
        form.reset();
        setCalificacion(0);
      } else {
        Swal.fire("Error", "Falló el envío", "error");
      }
    } catch {
      Swal.fire("Error", "Sin conexión", "error");
    }
  };

  return (
    <div className="containerEvaluacionViaje">

      {/* HEADER */}
      <div className="hero">
        <h1>EVALUACIÓN DEL VIAJE</h1>
        <div className="hero-line"></div>
      </div>

      <form onSubmit={handleSubmit} className="containerForm">

        {/* DATOS */}
        <div className="container-datos">
          <input name="nombre" placeholder="Nombre completo" />
          <input type="date" name="fecha" />
        </div>

        {/* HOTEL TRANSFER */}
        <div className="seccion">
          <button type="button" onClick={toggleSeccion}>Hotel Transfer</button>
          <div className="seccion-cuerpo abierto">

            {["lima","cusco","valle","arequipa"].map((item) => (
              <div key={item}>
                {item}
                {[1,2,3,4].map(n => (
                  <input key={n} type="radio" name={`transfer-${item}`} value={n}/>
                ))}
              </div>
            ))}

            <textarea name="comentarioHotelTransfer" placeholder="Comentario"/>
          </div>
        </div>

        {/* RESTAURANTES */}
        <div className="seccion">
          <button type="button" onClick={toggleSeccion}>Restaurantes</button>
          <div className="seccion-cuerpo abierto">

            {[1,2,3,4].map(i => (
              <div key={i}>
                <input name={`rest-ubicacion-${i}`} placeholder="Ubicación"/>
                <input name={`rest-nombre-${i}`} placeholder="Nombre"/>
                {[1,2,3,4].map(n => (
                  <input key={n} type="radio" name={`rest-calif-${i}`} value={n}/>
                ))}
              </div>
            ))}

            <textarea name="comentarioRestaurante"/>
          </div>
        </div>

        {/* RATING */}
        <div className="input-radioValoracion">
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <button
              type="button"
              key={n}
              onClick={() => setCalificacion(n)}
              style={{
                background: n <= calificacion ? "#195d40" : ""
              }}
            >
              {n}
            </button>
          ))}
        </div>

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}