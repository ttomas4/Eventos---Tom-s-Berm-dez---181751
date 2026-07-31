import { useState } from "react";
import "./Formulario.css";

function Formulario() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [hover, setHover] = useState(false);

  const manejarNombre = (e) => {
    console.log("Nombre:", e.target.value);
    setNombre(e.target.value);
  };

  const manejarEmail = (e) => {
    console.log("Email:", e.target.value);
    setEmail(e.target.value);
  };

  const enviarFormulario = (e) => {
    e.preventDefault();

    console.log("Formulario enviado");
    console.log({
      nombre,
      email,
    });
  };

  const detectarEnter = (e) => {
    if (e.key === "Enter") {
      console.log("Se presionó Enter en el campo Nombre");
    }
  };

  return (
    <div className="contenedor">
      <form onSubmit={enviarFormulario} className="formulario">

        <h2>Formulario de Contacto</h2>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={manejarNombre}
          onFocus={() => console.log("Nombre activo")}
          onBlur={() => console.log("Nombre perdió el foco")}
          onKeyDown={detectarEnter}
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={manejarEmail}
          onFocus={() => console.log("Email activo")}
          onBlur={() => console.log("Email perdió el foco")}
        />

        <button
          type="submit"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            backgroundColor: hover ? "#2f80ed" : "#46e5c3",
          }}
        >
          Enviar
        </button>

      </form>
    </div>
  );
}

export default Formulario;