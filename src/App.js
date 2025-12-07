import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Formulario from "./Formulario";
import ListaMensajes from "./ListaMensajes";
import PrivateRoute from "./PrivateRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/enviar-mensaje" 
        element={
          <PrivateRoute>
            <Formulario />
          </PrivateRoute>
        }
      />

      <Route
        path="/ver-mensajes" 
        element={
          <PrivateRoute>
            <ListaMensajes />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}