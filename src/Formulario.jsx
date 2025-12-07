import { useState } from "react";
import { db } from "./firebase";
import { ref, push } from "firebase/database";
import { useAuth } from "./authContext"; 

export default function Formulario() {
  const [mensaje, setMensaje] = useState(""); 
  const [msg, setMsg] = useState("");
  const { user } = useAuth(); 

  const guardar = async (e) => {
    e.preventDefault();

    if (!mensaje.trim()) {
      setMsg("El mensaje no puede estar vacío");
      return;
    }

    try {
      await push(ref(db, "mensajes"), {
        texto: mensaje,
        usuario: user?.email || "Anónimo", 
        userId: user?.uid, 
        fecha: Date.now()
      });

      setMsg("Mensaje enviado correctamente");
      setMensaje("");
    } catch (error) {
      setMsg("Error: " + error.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Enviar Mensaje</h2>
      <p>Usuario: {user?.email}</p>

      <form onSubmit={guardar}>
        <textarea
          placeholder="Escribe tu mensaje aquí..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          rows="4"
          style={{ width: "300px", padding: "8px" }}
        />
        <br /><br />

        <button>Enviar Mensaje</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}