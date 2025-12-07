
import { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const pass = e.target.pass.value;

    try {
      await signInWithEmailAndPassword(auth, email, pass);
      setMsg("Inicio de sesión correcto");
      navigate("/enviar-mensaje");
    } catch (error) {
      setMsg("Error: " + error.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Iniciar sesión</h2>

      <form onSubmit={login}>
        <input name="email" type="email" placeholder="Correo" /> <br /><br />
        <input name="pass" type="password" placeholder="Contraseña" /> <br /><br />
        <button>Entrar</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}
