import { useEffect, useState } from "react";
import { db } from "./firebase";
import { ref, onValue } from "firebase/database";

export default function ListaMensajes() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const refDB = ref(db, "mensajes"); 

    onValue(refDB, (snap) => {
      const data = snap.val();
      if (data) {
        const mensajesArray = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setLista(mensajesArray);
      } else {
        setLista([]);
      }
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>📨 Mensajes Enviados</h2>

      {lista.length === 0 ? (
        <p>No hay mensajes aún</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {lista.map((m) => (
            <li key={m.id} style={{ 
              border: "1px solid #ddd", 
              margin: "10px 0", 
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9"
            }}>
              <div style={{ marginBottom: "5px" }}>
                <strong>👤 {m.usuario}</strong>
              </div>
              <div style={{ marginBottom: "10px" }}>
                {m.texto}
              </div>
              <small style={{ color: "#666" }}>
                📅 {new Date(m.fecha).toLocaleString()}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}